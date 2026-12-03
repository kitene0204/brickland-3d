import type { RealtimeChannel } from '@supabase/supabase-js';
import type { BoardColorId, BoardSize, PlacedBrick } from '../types/brick';
import { getSupabaseClient } from './supabaseClient';

export interface CollabPeer {
  peerId: string;
  name: string;
  color: string;
}

export interface CollabSyncPayload {
  bricks: PlacedBrick[];
  boardSize: BoardSize;
  boardColor: BoardColorId;
  senderId: string;
}

const PEER_COLORS = ['#0EA5E9', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#EF4444'];

const myPeerId = `peer_${Math.random().toString(36).slice(2, 10)}`;
let activeChannel: RealtimeChannel | null = null;
let applyingRemote = false;

export function getMyPeerId(): string {
  return myPeerId;
}

export function isApplyingRemoteSync(): boolean {
  return applyingRemote;
}

/** URL 쿼리(?room=1모둠)로 전달된 공동작업 방 코드를 읽어옵니다 */
export function getUrlRoomCode(): string | null {
  if (typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get('room');
  const cleaned = raw?.trim();
  return cleaned ? cleaned : null;
}

export function leaveCollabRoom() {
  const client = getSupabaseClient();
  if (activeChannel && client) {
    void client.removeChannel(activeChannel);
  }
  activeChannel = null;
}

export function broadcastCollabState(
  bricks: PlacedBrick[],
  boardSize: BoardSize,
  boardColor: BoardColorId
) {
  if (!activeChannel || applyingRemote) return;
  const payload: CollabSyncPayload = {
    bricks,
    boardSize,
    boardColor,
    senderId: myPeerId,
  };
  void activeChannel.send({
    type: 'broadcast',
    event: 'full_sync',
    payload,
  });
}

export async function joinCollabRoom(
  roomCodeRaw: string,
  userNameRaw: string,
  handlers: {
    getLocalState: () => {
      bricks: PlacedBrick[];
      boardSize: BoardSize;
      boardColor: BoardColorId;
    };
    onRemoteSync: (payload: CollabSyncPayload) => void;
    onPeersChange: (peers: CollabPeer[]) => void;
  }
): Promise<{ ok: boolean; roomCode?: string; error?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, error: 'Supabase가 연결되어 있지 않아요.' };
  }

  leaveCollabRoom();

  const roomCode = roomCodeRaw.trim() || '1모둠';
  const userName = userNameRaw.trim() || '친구';
  const myColor = PEER_COLORS[Math.floor(Math.random() * PEER_COLORS.length)];

  const channelName = `brickland_collab_${encodeURIComponent(roomCode.toLowerCase())}`;
  const channel = client.channel(channelName, {
    config: {
      presence: { key: myPeerId },
      broadcast: { self: false },
    },
  });

  channel.on('presence', { event: 'sync' }, () => {
    const state = channel.presenceState<{ name?: string; color?: string }>();
    const peers: CollabPeer[] = Object.entries(state).map(([peerId, metas]) => {
      const first = metas[0];
      return {
        peerId,
        name: first?.name ?? '친구',
        color: first?.color ?? '#0EA5E9',
      };
    });
    handlers.onPeersChange(peers);
  });

  channel.on('broadcast', { event: 'full_sync' }, ({ payload }) => {
    const data = payload as CollabSyncPayload | undefined;
    if (!data || data.senderId === myPeerId) return;
    applyingRemote = true;
    try {
      handlers.onRemoteSync(data);
    } finally {
      window.setTimeout(() => {
        applyingRemote = false;
      }, 80);
    }
  });

  channel.on('broadcast', { event: 'sync_request' }, ({ payload }) => {
    const req = payload as { requesterId?: string } | undefined;
    if (!req || req.requesterId === myPeerId) return;
    const local = handlers.getLocalState();
    if (local.bricks.length > 0) {
      broadcastCollabState(local.bricks, local.boardSize, local.boardColor);
    }
  });

  return new Promise((resolve) => {
    let settled = false;
    const timeout = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve({ ok: false, error: '연결 시간이 초과되었어요. 다시 시도해 주세요.' });
      }
    }, 8000);

    channel.subscribe((status) => {
      if (status === 'SUBSCRIBED' && !settled) {
        settled = true;
        window.clearTimeout(timeout);
        activeChannel = channel;
        void channel.track({ name: userName, color: myColor });
        // 방에 이미 있는 친구에게 현재 작품 동기화 요청
        void channel.send({
          type: 'broadcast',
          event: 'sync_request',
          payload: { requesterId: myPeerId },
        });
        resolve({ ok: true, roomCode });
      } else if ((status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') && !settled) {
        settled = true;
        window.clearTimeout(timeout);
        resolve({ ok: false, error: '실시간 방 연결에 실패했어요.' });
      }
    });
  });
}
