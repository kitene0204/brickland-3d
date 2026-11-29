import React from 'react';

interface ExtraSpecialBrickProps {
  typeId: string;
  color: string;
  bw: number;
  bd: number;
  worldHeight: number;
  isGhost: boolean;
  isEraseHover: boolean;
}

/**
 * 확장된 경사·탈것·꾸미기 특수 레고 브릭 3D 렌더러
 * 아치문, 자동차 앞유리, 비행기 날개, 헬기 프로펠러, 핸들, 헤드라이트, 사다리, 계단,
 * 야자수, 울타리, 가로등, 신호등, 깃발, 보물상자, 빛나는 보석, 횃불, 벤치를 입체적으로 그립니다!
 */
export const ExtraSpecialBrick: React.FC<ExtraSpecialBrickProps> = ({
  typeId,
  color,
  bw,
  bd,
  worldHeight,
  isGhost,
  isEraseHover,
}) => {
  const halfH = worldHeight / 2;
  const displayColor = isEraseHover ? '#FF3B30' : color;
  const mat = {
    color: displayColor,
    roughness: 0.28,
    metalness: 0.05,
    transparent: isGhost || isEraseHover,
    opacity: isGhost ? 0.52 : isEraseHover ? 0.78 : 1,
  };
  const cast = !isGhost;

  // 1) 🏛️ 아치문 (arch1x3, arch1x4)
  if (typeId === 'arch1x3' || typeId === 'arch1x4') {
    const pillarW = 0.85;
    const span = bd - 0.04;
    const offsetZ = (span - pillarW) / 2;
    return (
      <group>
        {/* 좌/우 기둥 */}
        <mesh position={[0, -worldHeight * 0.14, -offsetZ]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.04, worldHeight * 0.72, pillarW]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -worldHeight * 0.14, offsetZ]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.04, worldHeight * 0.72, pillarW]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* 상단 아치 들보 */}
        <mesh position={[0, halfH - 0.22, 0]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.04, 0.44, span]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* 아치 곡선 느낌의 양쪽 경사 지지대 */}
        <mesh position={[0, halfH - 0.48, -offsetZ + 0.5]} rotation={[0.6, 0, 0]} castShadow={cast}>
          <boxGeometry args={[bw - 0.08, 0.28, 0.55]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, halfH - 0.48, offsetZ - 0.5]} rotation={[-0.6, 0, 0]} castShadow={cast}>
          <boxGeometry args={[bw - 0.08, 0.28, 0.55]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      </group>
    );
  }

  // 2) 🚘 자동차 앞유리창 (windshield2x2)
  if (typeId === 'windshield2x2') {
    return (
      <group>
        {/* 하단 차체 프레임 */}
        <mesh position={[0, -halfH + 0.18, 0]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.04, 0.36, bd - 0.04]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* 비스듬한 반투명 하늘색 유리창 */}
        <mesh position={[0, 0.12, -0.05]} rotation={[-0.45, 0, 0]} castShadow={cast}>
          <boxGeometry args={[bw - 0.14, worldHeight * 0.85, 0.14]} />
          <meshStandardMaterial
            color={isEraseHover ? '#FF3B30' : '#7CE8FF'}
            roughness={0.08}
            metalness={0.15}
            transparent
            opacity={isGhost ? 0.35 : 0.62}
          />
        </mesh>
        {/* 좌/우 유리 기둥(A필러) */}
        <mesh position={[-bw / 2 + 0.1, 0.12, -0.05]} rotation={[-0.45, 0, 0]} castShadow={cast}>
          <boxGeometry args={[0.14, worldHeight * 0.88, 0.18]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[bw / 2 - 0.1, 0.12, -0.05]} rotation={[-0.45, 0, 0]} castShadow={cast}>
          <boxGeometry args={[0.14, worldHeight * 0.88, 0.18]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      </group>
    );
  }

  // 3) ✈️ 비행기 날개 (wing2x3)
  if (typeId === 'wing2x3') {
    return (
      <group>
        {/* 두툼한 안쪽 날개 + 얇게 뻗는 바깥 날개 */}
        <mesh position={[0, 0, -0.35]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.04, worldHeight - 0.04, bd * 0.72]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, 0, 0.65]} rotation={[0, 0, 0]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw * 0.62, worldHeight * 0.72, bd * 0.5]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* 날개 끝 빨간/초록 항법등 포인트 */}
        <mesh position={[0, 0.06, bd / 2 - 0.15]} castShadow={cast}>
          <sphereGeometry args={[0.14, 12, 12]} />
          <meshStandardMaterial color="#E3000B" emissive="#E3000B" emissiveIntensity={0.4} />
        </mesh>
      </group>
    );
  }

  // 4) 🚁 헬기 프로펠러 (propeller3x3)
  if (typeId === 'propeller3x3') {
    return (
      <group>
        {/* 중앙 회전축 베이스 */}
        <mesh position={[0, -0.1, 0]} castShadow={cast} receiveShadow={cast}>
          <cylinderGeometry args={[0.45, 0.55, worldHeight * 0.75, 16]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* 상단 로터 캡 */}
        <mesh position={[0, halfH - 0.05, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.25, 0.3, 0.25, 16]} />
          <meshStandardMaterial color="#22262B" roughness={0.35} />
        </mesh>
        {/* 십자형 대형 프로펠러 날개 4개 */}
        <mesh position={[0, halfH - 0.06, 0]} castShadow={cast}>
          <boxGeometry args={[bw - 0.1, 0.09, 0.34]} />
          <meshStandardMaterial color="#1E293B" roughness={0.3} />
        </mesh>
        <mesh position={[0, halfH - 0.06, 0]} castShadow={cast}>
          <boxGeometry args={[0.34, 0.09, bd - 0.1]} />
          <meshStandardMaterial color="#1E293B" roughness={0.3} />
        </mesh>
      </group>
    );
  }

  // 5) 🛞 레이싱 핸들 (steering2x2)
  if (typeId === 'steering2x2') {
    return (
      <group>
        <mesh position={[0, -halfH + 0.18, 0]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.05, 0.36, bd - 0.05]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* 핸들 기둥 */}
        <mesh position={[0, 0.1, 0.15]} rotation={[0.55, 0, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.14, 0.18, 0.85, 12]} />
          <meshStandardMaterial color="#334155" roughness={0.4} />
        </mesh>
        {/* 둥근 핸들 링 */}
        <mesh position={[0, 0.42, 0.4]} rotation={[0.55, 0, 0]} castShadow={cast}>
          <torusGeometry args={[0.42, 0.1, 12, 24]} />
          <meshStandardMaterial color="#1E293B" roughness={0.3} />
        </mesh>
      </group>
    );
  }

  // 6) 💡 자동차 헤드라이트 (headlight1x2)
  if (typeId === 'headlight1x2') {
    return (
      <group>
        <mesh castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.04, worldHeight - 0.04, bd - 0.04]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* 앞면 번쩍이는 라이트 2개 */}
        {[-0.45, 0.45].map((zOff, i) => (
          <mesh key={i} position={[bw / 2, 0, zOff]} rotation={[0, 0, Math.PI / 2]} castShadow={cast}>
            <cylinderGeometry args={[0.26, 0.26, 0.14, 16]} />
            <meshStandardMaterial
              color="#FFFBEB"
              emissive="#FFD502"
              emissiveIntensity={0.85}
              roughness={0.1}
            />
          </mesh>
        ))}
      </group>
    );
  }

  // 7) 🪜 사다리 (ladder1x2)
  if (typeId === 'ladder1x2') {
    const rungs = [-0.75, -0.25, 0.25, 0.75];
    return (
      <group>
        {/* 좌/우 세로 기둥 */}
        <mesh position={[0, 0, -0.55]} castShadow={cast}>
          <boxGeometry args={[0.22, worldHeight - 0.04, 0.2]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, 0, 0.55]} castShadow={cast}>
          <boxGeometry args={[0.22, worldHeight - 0.04, 0.2]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* 가로 발판 4개 */}
        {rungs.map((yOff, i) => (
          <mesh key={i} position={[0, yOff, 0]} castShadow={cast}>
            <boxGeometry args={[0.16, 0.14, 1.1]} />
            <meshStandardMaterial {...mat} />
          </mesh>
        ))}
      </group>
    );
  }

  // 8) 📶 계단 블록 (stairs2x3)
  if (typeId === 'stairs2x3') {
    return (
      <group>
        {/* 3단 계단 */}
        <mesh position={[0, -halfH + worldHeight / 6, bd / 3]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.04, worldHeight / 3, bd / 3]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -halfH + worldHeight / 3, 0]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.04, (worldHeight * 2) / 3, bd / 3]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, 0, -bd / 3]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.04, worldHeight - 0.02, bd / 3]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      </group>
    );
  }

  // 9) 🌴 야자수 나무 (palm1x1) — 기둥이 바닥(-halfH)에 정확히 밀착!
  if (typeId === 'palm1x1') {
    const leafAngles = [0, 1.25, 2.5, 3.75, 5.0];
    const trunkH = worldHeight * 0.78;
    return (
      <group>
        {/* 갈색 야자수 기둥 */}
        <mesh position={[0, -halfH + trunkH / 2, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.18, 0.28, trunkH, 10]} />
          <meshStandardMaterial color={isEraseHover ? '#FF3B30' : '#8B5A2B'} roughness={0.65} />
        </mesh>
        {/* 코코넛 2개 */}
        <mesh position={[0.16, halfH - 0.55, 0.1]} castShadow={cast}>
          <sphereGeometry args={[0.14, 10, 10]} />
          <meshStandardMaterial color="#5C3A21" roughness={0.6} />
        </mesh>
        <mesh position={[-0.14, halfH - 0.55, -0.1]} castShadow={cast}>
          <sphereGeometry args={[0.14, 10, 10]} />
          <meshStandardMaterial color="#5C3A21" roughness={0.6} />
        </mesh>
        {/* 사방으로 뻗는 야자수 잎 5장 */}
        {leafAngles.map((ang, i) => (
          <group key={i} position={[0, halfH - 0.35, 0]} rotation={[0, ang, 0]}>
            <mesh position={[0.55, 0.05, 0]} rotation={[0, 0, -0.35]} castShadow={cast}>
              <boxGeometry args={[1.1, 0.09, 0.34]} />
              <meshStandardMaterial color={isEraseHover ? '#FF3B30' : '#22C55E'} roughness={0.4} />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  // 10) 🚧 울타리 (fence1x3)
  if (typeId === 'fence1x3') {
    const posts = [-1.15, -0.38, 0.38, 1.15];
    return (
      <group>
        {/* 하단 받침 */}
        <mesh position={[0, -halfH + 0.14, 0]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[0.38, 0.28, bd - 0.06]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {/* 세로 기둥 4개 */}
        {posts.map((zOff, i) => (
          <mesh key={i} position={[0, 0.05, zOff]} castShadow={cast}>
            <boxGeometry args={[0.24, worldHeight * 0.85, 0.2]} />
            <meshStandardMaterial {...mat} />
          </mesh>
        ))}
        {/* 가로 바 2줄 */}
        <mesh position={[0, 0.28, 0]} castShadow={cast}>
          <boxGeometry args={[0.28, 0.18, bd - 0.08]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -0.1, 0]} castShadow={cast}>
          <boxGeometry args={[0.28, 0.18, bd - 0.08]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      </group>
    );
  }

  // 11) 🏮 가로등 (streetlight1x1)
  if (typeId === 'streetlight1x1') {
    return (
      <group>
        <mesh position={[0, -halfH + 0.16, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.35, 0.42, 0.32, 12]} />
          <meshStandardMaterial color="#334155" roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.05, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.1, 0.14, worldHeight * 0.78, 10]} />
          <meshStandardMaterial color="#475569" roughness={0.4} />
        </mesh>
        {/* 빛나는 둥근 전구 */}
        <mesh position={[0, halfH - 0.26, 0]} castShadow={cast}>
          <sphereGeometry args={[0.32, 16, 16]} />
          <meshStandardMaterial
            color="#FEF08A"
            emissive="#FFD502"
            emissiveIntensity={0.9}
            roughness={0.1}
          />
        </mesh>
        {/* 전등 갓 */}
        <mesh position={[0, halfH - 0.02, 0]} castShadow={cast}>
          <coneGeometry args={[0.42, 0.22, 14]} />
          <meshStandardMaterial color="#1E293B" roughness={0.4} />
        </mesh>
      </group>
    );
  }

  // 12) 🚦 신호등 (trafficlight1x1)
  if (typeId === 'trafficlight1x1') {
    return (
      <group>
        <mesh position={[0, -halfH + 0.55, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.1, 0.14, 1.1, 10]} />
          <meshStandardMaterial color="#475569" roughness={0.4} />
        </mesh>
        {/* 검은 신호등 본체 */}
        <mesh position={[0, halfH - 0.52, 0]} castShadow={cast}>
          <boxGeometry args={[0.42, 1.05, 0.42]} />
          <meshStandardMaterial color="#1E293B" roughness={0.35} />
        </mesh>
        {/* 빨·노·초 신호등 불빛 */}
        <mesh position={[0.22, halfH - 0.24, 0]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#E3000B" emissive="#E3000B" emissiveIntensity={0.85} />
        </mesh>
        <mesh position={[0.22, halfH - 0.52, 0]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#FFD502" emissive="#FFD502" emissiveIntensity={0.85} />
        </mesh>
        <mesh position={[0.22, halfH - 0.8, 0]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.85} />
        </mesh>
      </group>
    );
  }

  // 13) 🚩 깃발 (flag1x1)
  if (typeId === 'flag1x1') {
    return (
      <group>
        <mesh position={[-0.25, -halfH + 0.14, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.3, 0.35, 0.28, 12]} />
          <meshStandardMaterial color="#64748B" roughness={0.4} />
        </mesh>
        <mesh position={[-0.25, 0, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.07, 0.08, worldHeight - 0.05, 10]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.5} roughness={0.3} />
        </mesh>
        {/* 펄럭이는 깃발 천 */}
        <mesh position={[0.28, halfH - 0.42, 0]} castShadow={cast}>
          <boxGeometry args={[0.98, 0.62, 0.08]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      </group>
    );
  }

  // 14) 🧰 보물상자 (chest1x2) — 바닥(-halfH)에 딱 밀착!
  if (typeId === 'chest1x2') {
    const boxH = worldHeight * 0.65;
    return (
      <group>
        {/* 나무 상자 본체 */}
        <mesh position={[0, -halfH + boxH / 2, 0]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.1, boxH, bd - 0.1]} />
          <meshStandardMaterial color={isEraseHover ? '#FF3B30' : '#92400E'} roughness={0.55} />
        </mesh>
        {/* 둥근 나무 뚜껑 */}
        <mesh position={[0, -halfH + boxH, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.45, 0.45, bd - 0.12, 14, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color={isEraseHover ? '#FF3B30' : '#78350F'} roughness={0.5} />
        </mesh>
        {/* 황금 자물쇠 */}
        <mesh position={[bw / 2 - 0.04, -halfH + boxH * 0.75, 0]} castShadow={cast}>
          <boxGeometry args={[0.12, 0.32, 0.32]} />
          <meshStandardMaterial color="#FFD502" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    );
  }

  // 15) 💎 빛나는 보석 크리스탈 (crystal1x1)
  if (typeId === 'crystal1x1') {
    return (
      <group>
        <mesh position={[0, -halfH + 0.12, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.38, 0.42, 0.24, 10]} />
          <meshStandardMaterial color="#475569" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.12, 0]} castShadow={cast}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color={displayColor}
            emissive={displayColor}
            emissiveIntensity={0.45}
            roughness={0.08}
            metalness={0.2}
            transparent
            opacity={isGhost ? 0.45 : 0.85}
          />
        </mesh>
      </group>
    );
  }

  // 16) 🔥 횃불 (torch1x1) — 막대 바닥이 -halfH에 밀착!
  if (typeId === 'torch1x1') {
    const stickH = worldHeight * 0.68;
    return (
      <group>
        <mesh position={[0, -halfH + stickH / 2, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.14, 0.12, stickH, 10]} />
          <meshStandardMaterial color="#78350F" roughness={0.65} />
        </mesh>
        <mesh position={[0, halfH - 0.3, 0]} castShadow={cast}>
          <coneGeometry args={[0.28, 0.62, 10]} />
          <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={0.85} />
        </mesh>
        <mesh position={[0, halfH - 0.38, 0]}>
          <sphereGeometry args={[0.18, 10, 10]} />
          <meshStandardMaterial color="#FEF08A" emissive="#FFD502" emissiveIntensity={0.95} />
        </mesh>
      </group>
    );
  }

  // ── 새로 추가한 탈것 부품 ──────────────────────────────
  const silver = { color: isEraseHover ? '#FF3B30' : '#CBD5E1', metalness: 0.75, roughness: 0.2 };
  const dark = { color: isEraseHover ? '#FF3B30' : '#1F2937', roughness: 0.5 };

  // 💺 운전석 의자 (seat2x2) — 앉는 판 + 등받이
  if (typeId === 'seat2x2') {
    return (
      <group>
        <mesh position={[0, -halfH + 0.2, 0]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.04, 0.4, bd - 0.04]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -halfH + 0.48, 0.1]} castShadow={cast}>
          <boxGeometry args={[bw - 0.5, 0.16, bd - 0.6]} />
          <meshStandardMaterial {...dark} />
        </mesh>
        <mesh position={[0, 0.12, -bd / 2 + 0.2]} rotation={[-0.12, 0, 0]} castShadow={cast}>
          <boxGeometry args={[bw - 0.5, worldHeight - 0.4, 0.22]} />
          <meshStandardMaterial {...dark} />
        </mesh>
      </group>
    );
  }

  // 💨 배기구 (exhaust1x1) — 은색 파이프 두 개
  if (typeId === 'exhaust1x1') {
    return (
      <group>
        <mesh position={[0, -halfH + 0.1, 0]} castShadow={cast}>
          <boxGeometry args={[0.9, 0.2, 0.9]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {[-0.18, 0.18].map((x) => (
          <group key={x} position={[x, 0.08, 0]}>
            <mesh castShadow={cast}>
              <cylinderGeometry args={[0.13, 0.13, worldHeight - 0.25, 14]} />
              <meshStandardMaterial {...silver} />
            </mesh>
            <mesh position={[0, halfH - 0.14, 0]}>
              <cylinderGeometry args={[0.09, 0.09, 0.04, 12]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  // 🏁 레이싱 스포일러 (spoiler1x4) — 하단 받침 + 기둥 두 개 + 날개판 (바닥 밀착!)
  if (typeId === 'spoiler1x4') {
    const legH = worldHeight - 0.18;
    return (
      <group>
        {[-bd / 2 + 0.6, bd / 2 - 0.6].map((z) => (
          <mesh key={z} position={[0, -halfH + legH / 2, z]} castShadow={cast}>
            <boxGeometry args={[0.24, legH, 0.24]} />
            <meshStandardMaterial {...dark} />
          </mesh>
        ))}
        <mesh position={[0, halfH - 0.1, 0]} rotation={[0, 0, -0.12]} castShadow={cast}>
          <boxGeometry args={[0.9, 0.12, bd - 0.05]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      </group>
    );
  }

  // 🔥 로켓 엔진 (engine2x2) — 바닥에 닿는 은색 노즐 + 빛나는 불꽃
  if (typeId === 'engine2x2') {
    return (
      <group>
        <mesh position={[0, halfH - 0.2, 0]} castShadow={cast}>
          <boxGeometry args={[bw - 0.04, 0.4, bd - 0.04]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -halfH + (worldHeight - 0.4) / 2, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.45, 0.82, worldHeight - 0.4, 20, 1, true]} />
          <meshStandardMaterial {...silver} side={2} />
        </mesh>
        <mesh position={[0, -halfH + 0.2, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.58, 0.4, 18]} />
          <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={0.9} transparent opacity={0.85} />
        </mesh>
      </group>
    );
  }

  // 🛩️ 제트 분사기 (jet1x2) — 하단 받침 + 앞뒤 원통 + 뒤쪽 파란 불빛 (바닥 밀착!)
  if (typeId === 'jet1x2') {
    return (
      <group>
        <mesh position={[0, -halfH + 0.14, 0]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[bw - 0.12, 0.28, bd - 0.16]} />
          <meshStandardMaterial {...dark} />
        </mesh>
        <mesh position={[0, -halfH + 0.56, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.36, 0.42, bd - 0.1, 18]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -halfH + 0.56, bd / 2 - 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.04, 16]} />
          <meshStandardMaterial {...silver} />
        </mesh>
        <mesh position={[0, -halfH + 0.56, -bd / 2 - 0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.9} />
        </mesh>
      </group>
    );
  }

  // ── 새로 추가한 꾸미기 ──────────────────────────────
  // 🌳 동글 덤불 (bush1x2) — 바닥(-halfH)에 딱 붙는 동글동글 덤불
  if (typeId === 'bush1x2') {
    const balls: [number, number, number, number][] = [
      [0, -halfH + 0.44, -0.45, 0.48],
      [0, -halfH + 0.44, 0.45, 0.48],
      [0, -halfH + 0.68, 0, 0.5],
      [0.1, -halfH + 0.78, -0.5, 0.32],
      [-0.1, -halfH + 0.78, 0.5, 0.32],
    ];
    return (
      <group>
        {balls.map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} castShadow={cast}>
            <sphereGeometry args={[r, 16, 12]} />
            <meshStandardMaterial {...mat} />
          </mesh>
        ))}
      </group>
    );
  }

  // 🪨 울퉁불퉁 바위 (rock2x2) — 바닥(-halfH) 밀착!
  if (typeId === 'rock2x2') {
    return (
      <group>
        <mesh position={[0, -halfH + 0.56, 0]} rotation={[0.3, 0.5, 0.1]} scale={[1, 0.65, 1]} castShadow={cast} receiveShadow={cast}>
          <dodecahedronGeometry args={[0.95, 0]} />
          <meshStandardMaterial {...mat} roughness={0.85} flatShading />
        </mesh>
        <mesh position={[0.45, -halfH + 0.32, 0.45]} rotation={[0.8, 0.2, 0.4]} castShadow={cast}>
          <dodecahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial {...mat} roughness={0.85} flatShading />
        </mesh>
      </group>
    );
  }

  // 🍄 빨간 버섯 (mushroom1x1) — 기둥 바닥 -halfH 밀착!
  if (typeId === 'mushroom1x1') {
    const stemH = Math.max(0.6, worldHeight * 0.62);
    return (
      <group>
        <mesh position={[0, -halfH + stemH / 2, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.16, 0.22, stemH, 14]} />
          <meshStandardMaterial color={isEraseHover ? '#FF3B30' : '#FFF7ED'} roughness={0.4} />
        </mesh>
        <mesh position={[0, -halfH + stemH - 0.05, 0]} castShadow={cast}>
          <sphereGeometry args={[0.48, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i * Math.PI * 2) / 5;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.3, -halfH + stemH + 0.25, Math.sin(a) * 0.3]}>
              <sphereGeometry args={[0.07, 8, 8]} />
              <meshStandardMaterial color="#FFFFFF" />
            </mesh>
          );
        })}
      </group>
    );
  }

  // 📮 우체통 (mailbox1x1) — 바닥(-halfH)에 딱 밀착!
  if (typeId === 'mailbox1x1') {
    const bodyH = worldHeight - 0.4;
    return (
      <group>
        <mesh position={[0, -halfH + bodyH / 2, 0]} castShadow={cast} receiveShadow={cast}>
          <boxGeometry args={[0.8, bodyH, 0.8]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -halfH + bodyH, 0]} rotation={[0, 0, Math.PI / 2]} castShadow={cast}>
          <cylinderGeometry args={[0.4, 0.4, 0.8, 18, 1, false, 0, Math.PI]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -halfH + bodyH * 0.72, 0.41]}>
          <boxGeometry args={[0.45, 0.07, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      </group>
    );
  }

  // 🧯 소화전 (hydrant1x1)
  if (typeId === 'hydrant1x1') {
    return (
      <group>
        <mesh position={[0, -halfH + 0.06, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.38, 0.4, 0.12, 16]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -0.05, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.24, 0.26, 0.8, 16]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, 0.38, 0]} castShadow={cast}>
          <sphereGeometry args={[0.24, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, 0.05, 0]} rotation={[0, 0, Math.PI / 2]} castShadow={cast}>
          <cylinderGeometry args={[0.1, 0.1, 0.72, 12]} />
          <meshStandardMaterial {...silver} />
        </mesh>
      </group>
    );
  }

  // ⛱️ 파라솔 (umbrella1x1) — 기둥 + 고른 색 큰 우산
  if (typeId === 'umbrella1x1') {
    return (
      <group>
        <mesh position={[0, -halfH + 0.08, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.36, 0.4, 0.16, 16]} />
          <meshStandardMaterial {...dark} />
        </mesh>
        <mesh castShadow={cast}>
          <cylinderGeometry args={[0.05, 0.05, worldHeight - 0.1, 10]} />
          <meshStandardMaterial {...silver} />
        </mesh>
        <mesh position={[0, halfH - 0.25, 0]} castShadow={cast}>
          <coneGeometry args={[1.5, 0.5, 16, 1, true]} />
          <meshStandardMaterial {...mat} side={2} />
        </mesh>
      </group>
    );
  }

  // ⛄ 눈사람 (snowman1x1) — 눈덩이 셋 + 당근 코 + 고른 색 모자
  if (typeId === 'snowman1x1') {
    const snow = { color: isEraseHover ? '#FF3B30' : '#F8FAFC', roughness: 0.6 };
    return (
      <group>
        <mesh position={[0, -halfH + 0.42, 0]} castShadow={cast}>
          <sphereGeometry args={[0.44, 18, 14]} />
          <meshStandardMaterial {...snow} />
        </mesh>
        <mesh position={[0, -halfH + 1.05, 0]} castShadow={cast}>
          <sphereGeometry args={[0.32, 18, 14]} />
          <meshStandardMaterial {...snow} />
        </mesh>
        <mesh position={[0, -halfH + 1.47, 0]} castShadow={cast}>
          <sphereGeometry args={[0.23, 16, 12]} />
          <meshStandardMaterial {...snow} />
        </mesh>
        <mesh position={[0, -halfH + 1.47, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.05, 0.18, 8]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
        {[-0.08, 0.08].map((x) => (
          <mesh key={x} position={[x, -halfH + 1.53, 0.2]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
        ))}
        <mesh position={[0, -halfH + 1.72, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.17, 0.17, 0.26, 14]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -halfH + 1.6, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.04, 16]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      </group>
    );
  }

  // 🗑️ 쓰레기통 (trashcan1x1) — 바닥(-halfH)에 딱 밀착!
  if (typeId === 'trashcan1x1') {
    const canH = worldHeight - 0.14;
    return (
      <group>
        <mesh position={[0, -halfH + canH / 2, 0]} castShadow={cast} receiveShadow={cast}>
          <cylinderGeometry args={[0.4, 0.34, canH, 18]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, -halfH + canH + 0.04, 0]} castShadow={cast}>
          <cylinderGeometry args={[0.44, 0.44, 0.1, 18]} />
          <meshStandardMaterial {...dark} />
        </mesh>
        <mesh position={[0, -halfH + canH + 0.12, 0]}>
          <boxGeometry args={[0.3, 0.06, 0.08]} />
          <meshStandardMaterial {...dark} />
        </mesh>
      </group>
    );
  }

  // 17) 🪑 공원 벤치 의자 (bench1x3)
  return (
    <group>
      {/* 좌/우 다리 */}
      <mesh position={[0, -halfH + 0.24, -1.05]} castShadow={cast}>
        <boxGeometry args={[0.75, 0.48, 0.18]} />
        <meshStandardMaterial color="#334155" roughness={0.4} />
      </mesh>
      <mesh position={[0, -halfH + 0.24, 1.05]} castShadow={cast}>
        <boxGeometry args={[0.75, 0.48, 0.18]} />
        <meshStandardMaterial color="#334155" roughness={0.4} />
      </mesh>
      {/* 앉는 판 */}
      <mesh position={[0.05, -0.04, 0]} castShadow={cast} receiveShadow={cast}>
        <boxGeometry args={[0.78, 0.16, bd - 0.08]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      {/* 등받이 */}
      <mesh position={[-0.32, 0.34, 0]} rotation={[0, 0, 0.15]} castShadow={cast}>
        <boxGeometry args={[0.14, 0.62, bd - 0.08]} />
        <meshStandardMaterial {...mat} />
      </mesh>
    </group>
  );
};
