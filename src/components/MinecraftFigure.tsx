import React from 'react';

interface MinecraftFigureProps {
  typeId: string;
  isGhost?: boolean;
  isEraseHover?: boolean;
}

/**
 * 쿠팡 사진 속 마인크래프트 레고 미니피규어·몹·동물·TNT 올스타 20종을
 * 각 캐릭터의 특징(다이아 갑옷, 황금 검, 활, 보라 눈 엔더맨, 머리 3개 위더,
 * 이끼 낀 철 골렘, 호박 눈 골렘, 뾰족 모자 마녀, 돼지/닭/늑대/소/거미, TNT 등)까지
 * 그대로 살려 3D로 입체 렌더링하는 컴포넌트입니다.
 */
export const MinecraftFigure: React.FC<MinecraftFigureProps> = ({
  typeId,
  isGhost = false,
  isEraseHover = false,
}) => {
  const transparent = isGhost || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : 1;
  const c = (hex: string) => (isEraseHover ? '#FF3B30' : hex);

  // --------------------------------------------------------------------------
  // 1. TNT 폭탄 블록 (2×2, 높이 3)
  // --------------------------------------------------------------------------
  if (typeId === 'mc_tnt') {
    return (
      <group>
        {/* 빨간 위/아래 몸체 */}
        <mesh position={[0, 0.36, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.92, 0.44, 1.92]} />
          <meshStandardMaterial color={c('#E52521')} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.36, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.92, 0.44, 1.92]} />
          <meshStandardMaterial color={c('#E52521')} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 가운데 하얀 TNT 띠 */}
        <mesh castShadow={!isGhost}>
          <boxGeometry args={[1.94, 0.48, 1.94]} />
          <meshStandardMaterial color={c('#F8FAFC')} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 4면에 픽셀 스타일 'T N T' 검정 글자 표현 */}
        {[0, Math.PI / 2, Math.PI, -Math.PI / 2].map((rot, idx) => (
          <group key={idx} rotation={[0, rot, 0]}>
            <group position={[0, 0, 0.98]}>
              {/* 왼쪽 T */}
              <mesh position={[-0.52, 0.1, 0]}><boxGeometry args={[0.34, 0.08, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
              <mesh position={[-0.52, -0.02, 0]}><boxGeometry args={[0.1, 0.28, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
              {/* 가운데 N */}
              <mesh position={[-0.12, 0, 0]}><boxGeometry args={[0.09, 0.3, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
              <mesh position={[0.12, 0, 0]}><boxGeometry args={[0.09, 0.3, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
              <mesh position={[0, 0, 0]} rotation={[0, 0, 0.55]}><boxGeometry args={[0.08, 0.3, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
              {/* 오른쪽 T */}
              <mesh position={[0.52, 0.1, 0]}><boxGeometry args={[0.34, 0.08, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
              <mesh position={[0.52, -0.02, 0]}><boxGeometry args={[0.1, 0.28, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
            </group>
          </group>
        ))}
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 2. 크리퍼 (4개의 발 + 초록 몸통 + 검정 크리퍼 얼굴)
  // --------------------------------------------------------------------------
  if (typeId === 'mc_creeper') {
    return (
      <group>
        {/* 4개의 네모 발 */}
        {[[-0.2, 0.24], [0.2, 0.24], [-0.2, -0.24], [0.2, -0.24]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.95, z]} castShadow={!isGhost}>
            <boxGeometry args={[0.32, 0.48, 0.32]} />
            <meshStandardMaterial color={c('#1B8A3D')} roughness={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 초록 몸통 */}
        <mesh position={[0, -0.22, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.54, 1.05, 0.42]} />
          <meshStandardMaterial color={c('#2E9E47')} roughness={0.35} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 네모 크리퍼 머리 */}
        <group position={[0, 0.62, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.66, 0.66, 0.66]} />
            <meshStandardMaterial color={c('#22A642')} roughness={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 크리퍼 눈 2개 + 찡그린 입 */}
          <mesh position={[-0.16, 0.1, 0.34]}><boxGeometry args={[0.16, 0.16, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0.16, 0.1, 0.34]}><boxGeometry args={[0.16, 0.16, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0, -0.04, 0.34]}><boxGeometry args={[0.16, 0.18, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[-0.14, -0.15, 0.34]}><boxGeometry args={[0.12, 0.18, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0.14, -0.15, 0.34]}><boxGeometry args={[0.12, 0.18, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 3. 엔더맨 (키 큰 검정 몸 + 보라 눈 + 손에 모래 블록!)
  // --------------------------------------------------------------------------
  if (typeId === 'mc_enderman') {
    return (
      <group>
        {/* 길쭉한 두 다리 */}
        {[-0.14, 0.14].map((x, i) => (
          <mesh key={i} position={[x, -0.88, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.14, 1.4, 0.14]} />
            <meshStandardMaterial color={c('#111418')} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 검정 몸통 */}
        <mesh position={[0, 0.18, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.48, 0.78, 0.28]} />
          <meshStandardMaterial color={c('#111418')} roughness={0.4} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 앞으로 뻗은 긴 양팔 + 손에 든 모래 블록 */}
        {[-0.32, 0.32].map((x, i) => (
          <mesh key={i} position={[x, 0.14, 0.34]} rotation={[Math.PI / 2.4, 0, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.12, 0.9, 0.12]} />
            <meshStandardMaterial color={c('#111418')} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        <mesh position={[0, 0.05, 0.65]} castShadow={!isGhost}>
          <boxGeometry args={[0.52, 0.52, 0.52]} />
          <meshStandardMaterial color={c('#E6C280')} roughness={0.45} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 머리 + 빛나는 보라 눈 */}
        <group position={[0, 0.9, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.58, 0.58, 0.58]} />
            <meshStandardMaterial color={c('#111418')} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[-0.15, 0, 0.3]}><boxGeometry args={[0.18, 0.08, 0.03]} /><meshStandardMaterial color="#D946EF" emissive="#D946EF" emissiveIntensity={0.8} /></mesh>
          <mesh position={[0.15, 0, 0.3]}><boxGeometry args={[0.18, 0.08, 0.03]} /><meshStandardMaterial color="#D946EF" emissive="#D946EF" emissiveIntensity={0.8} /></mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 4. 위더 보스 (검정 T자 갈비뼈 몸통 + 해골 머리 3개!)
  // --------------------------------------------------------------------------
  if (typeId === 'mc_wither') {
    return (
      <group>
        {/* 꼬리/척추 */}
        <mesh position={[0, -0.55, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.28, 1.35, 0.28]} />
          <meshStandardMaterial color={c('#1E2229')} roughness={0.45} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 갈비뼈 3줄 */}
        {[-0.6, -0.25, 0.1].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.72, 0.14, 0.34]} />
            <meshStandardMaterial color={c('#2C313A')} roughness={0.45} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* T자 가로 어깨 */}
        <mesh position={[0, 0.45, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.75, 0.28, 0.32]} />
          <meshStandardMaterial color={c('#181B20')} roughness={0.4} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 3개의 위더 해골 머리 (가운데 1 + 좌우 2) */}
        {[
          { x: 0, y: 0.92, s: 0.58 },
          { x: -0.68, y: 0.8, s: 0.44 },
          { x: 0.68, y: 0.8, s: 0.44 },
        ].map((h, i) => (
          <group key={i} position={[h.x, h.y, 0]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[h.s, h.s, h.s]} />
              <meshStandardMaterial color={c('#1E2229')} roughness={0.4} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[-h.s * 0.22, 0.04, h.s / 2 + 0.01]}>
              <boxGeometry args={[0.12, 0.09, 0.02]} />
              <meshStandardMaterial color="#E2E8F0" emissive="#FFFFFF" emissiveIntensity={0.6} />
            </mesh>
            <mesh position={[h.s * 0.22, 0.04, h.s / 2 + 0.01]}>
              <boxGeometry args={[0.12, 0.09, 0.02]} />
              <meshStandardMaterial color="#E2E8F0" emissive="#FFFFFF" emissiveIntensity={0.6} />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 5. 철 골렘 (하얀 거대 몸통 + 초록 이끼 + 긴 팔 + 빨간 눈!)
  // --------------------------------------------------------------------------
  if (typeId === 'mc_iron_golem') {
    return (
      <group>
        {[-0.32, 0.32].map((x, i) => (
          <mesh key={i} position={[x, -0.82, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.38, 1.1, 0.42]} />
            <meshStandardMaterial color={c('#E5E7EB')} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 넓은 상체 + 이끼 무늬 */}
        <mesh position={[0, 0.14, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.15, 0.92, 0.56]} />
          <meshStandardMaterial color={c('#F1F5F9')} roughness={0.4} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[-0.25, 0.2, 0.29]}><boxGeometry args={[0.35, 0.45, 0.04]} /><meshStandardMaterial color="#4D7C0F" /></mesh>
        {/* 굵고 긴 양팔 */}
        {[-0.78, 0.78].map((x, i) => (
          <mesh key={i} position={[x, -0.1, 0.08]} castShadow={!isGhost}>
            <boxGeometry args={[0.34, 1.45, 0.38]} />
            <meshStandardMaterial color={c('#E2E8F0')} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 머리 + 긴 코 + 빨간 눈 */}
        <group position={[0, 0.88, 0.06]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.56, 0.62, 0.54]} />
            <meshStandardMaterial color={c('#F1F5F9')} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, -0.06, 0.32]}><boxGeometry args={[0.16, 0.28, 0.14]} /><meshStandardMaterial color="#CBD5E1" /></mesh>
          <mesh position={[-0.14, 0.1, 0.28]}><boxGeometry args={[0.12, 0.08, 0.02]} /><meshStandardMaterial color="#DC2626" /></mesh>
          <mesh position={[0.14, 0.1, 0.28]}><boxGeometry args={[0.12, 0.08, 0.02]} /><meshStandardMaterial color="#DC2626" /></mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 6. 눈 골렘 (하얀 눈사람 몸 + 주황 호박 머리 + 나뭇가지 팔!)
  // --------------------------------------------------------------------------
  if (typeId === 'mc_snow_golem') {
    return (
      <group>
        <mesh position={[0, -0.78, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.84, 0.82, 0.84]} />
          <meshStandardMaterial color={c('#F8FAFC')} roughness={0.35} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.02, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.72, 0.72, 0.72]} />
          <meshStandardMaterial color={c('#FFFFFF')} roughness={0.35} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 검은 단추 3개 */}
        {[-0.18, 0, 0.18].map((y, i) => (
          <mesh key={i} position={[0, y, 0.37]}><boxGeometry args={[0.1, 0.1, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
        ))}
        {/* 갈색 나뭇가지 팔 */}
        {[-0.54, 0.54].map((x, i) => (
          <mesh key={i} position={[x, 0.05, 0]} rotation={[0, 0, i === 0 ? 0.3 : -0.3]} castShadow={!isGhost}>
            <boxGeometry args={[0.45, 0.12, 0.12]} />
            <meshStandardMaterial color="#6D4C41" />
          </mesh>
        ))}
        {/* 주황색 조각된 호박 머리 */}
        <group position={[0, 0.68, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.68, 0.68, 0.68]} />
            <meshStandardMaterial color={c('#F97316')} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[-0.15, 0.08, 0.35]}><boxGeometry args={[0.14, 0.14, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0.15, 0.08, 0.35]}><boxGeometry args={[0.14, 0.14, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0, -0.14, 0.35]}><boxGeometry args={[0.38, 0.12, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 7. 블레이즈 (불타는 노란 머리 + 빙글빙글 주황 막대들!)
  // --------------------------------------------------------------------------
  if (typeId === 'mc_blaze') {
    return (
      <group>
        {/* 중앙 화염 코어 기둥 */}
        <mesh position={[0, -0.25, 0]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.16, 0.12, 1.3, 12]} />
          <meshStandardMaterial color={c('#F59E0B')} emissive="#F97316" emissiveIntensity={0.4} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 주위를 감싸는 4개의 황금 불막대 */}
        {[[-0.32, 0.25], [0.32, 0.25], [-0.32, -0.25], [0.32, -0.25]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.2 + (i % 2) * 0.22, z]} castShadow={!isGhost}>
            <boxGeometry args={[0.14, 0.85, 0.14]} />
            <meshStandardMaterial color={c('#FACC15')} emissive="#F59E0B" emissiveIntensity={0.45} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 불타는 블레이즈 머리 */}
        <group position={[0, 0.62, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.62, 0.62, 0.62]} />
            <meshStandardMaterial color={c('#FACC15')} emissive="#F59E0B" emissiveIntensity={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[-0.15, 0.04, 0.32]}><boxGeometry args={[0.14, 0.1, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0.15, 0.04, 0.32]}><boxGeometry args={[0.14, 0.1, 0.03]} /><meshStandardMaterial color="#111827" /></mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 8. 마인크래프트 동물 5종 (돼지, 닭, 늑대, 소, 거미)
  // --------------------------------------------------------------------------
  if (typeId === 'mc_pig') {
    return (
      <group>
        {[[-0.28, 0.5], [0.28, 0.5], [-0.28, -0.5], [0.28, -0.5]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.4, z]} castShadow={!isGhost}>
            <boxGeometry args={[0.26, 0.38, 0.26]} />
            <meshStandardMaterial color={c('#F48FB1')} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        <mesh position={[0, 0.02, -0.05]} castShadow={!isGhost}>
          <boxGeometry args={[0.88, 0.62, 1.35]} />
          <meshStandardMaterial color={c('#F06292')} transparent={transparent} opacity={opacity} />
        </mesh>
        <group position={[0, 0.22, 0.72]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.66, 0.62, 0.58]} />
            <meshStandardMaterial color={c('#F48FB1')} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 튀어나온 돼지 코 */}
          <mesh position={[0, -0.08, 0.33]}>
            <boxGeometry args={[0.34, 0.22, 0.12]} />
            <meshStandardMaterial color="#EC407A" />
          </mesh>
          <mesh position={[-0.18, 0.1, 0.3]}><boxGeometry args={[0.1, 0.1, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0.18, 0.1, 0.3]}><boxGeometry args={[0.1, 0.1, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>
        </group>
      </group>
    );
  }

  if (typeId === 'mc_chicken') {
    return (
      <group>
        {[-0.16, 0.16].map((x, i) => (
          <mesh key={i} position={[x, -0.44, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.14, 0.32, 0.24]} />
            <meshStandardMaterial color="#F59E0B" />
          </mesh>
        ))}
        <mesh position={[0, -0.06, -0.05]} castShadow={!isGhost}>
          <boxGeometry args={[0.68, 0.5, 0.74]} />
          <meshStandardMaterial color={c('#FFFFFF')} transparent={transparent} opacity={opacity} />
        </mesh>
        <group position={[0, 0.34, 0.22]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.48, 0.48, 0.44]} />
            <meshStandardMaterial color={c('#FFFFFF')} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 노란 부리 + 빨간 턱수염 */}
          <mesh position={[0, -0.02, 0.28]}><boxGeometry args={[0.26, 0.14, 0.16]} /><meshStandardMaterial color="#FACC15" /></mesh>
          <mesh position={[0, -0.15, 0.24]}><boxGeometry args={[0.14, 0.14, 0.1]} /><meshStandardMaterial color="#E52521" /></mesh>
          <mesh position={[-0.14, 0.08, 0.23]}><boxGeometry args={[0.08, 0.08, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0.14, 0.08, 0.23]}><boxGeometry args={[0.08, 0.08, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>
        </group>
      </group>
    );
  }

  if (typeId === 'mc_wolf') {
    return (
      <group>
        {[[-0.24, 0.5], [0.24, 0.5], [-0.24, -0.5], [0.24, -0.5]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.38, z]} castShadow={!isGhost}>
            <boxGeometry args={[0.2, 0.42, 0.2]} />
            <meshStandardMaterial color={c('#CBD5E1')} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        <mesh position={[0, 0.02, -0.08]} castShadow={!isGhost}>
          <boxGeometry args={[0.72, 0.54, 1.25]} />
          <meshStandardMaterial color={c('#E2E8F0')} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 빨간 목줄 */}
        <mesh position={[0, 0.06, 0.52]}><boxGeometry args={[0.76, 0.58, 0.14]} /><meshStandardMaterial color="#E52521" /></mesh>
        <group position={[0, 0.18, 0.78]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.58, 0.54, 0.48]} />
            <meshStandardMaterial color={c('#CBD5E1')} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 뾰족 귀 2개 & 주둥이 */}
          <mesh position={[-0.2, 0.34, -0.06]}><boxGeometry args={[0.16, 0.18, 0.12]} /><meshStandardMaterial color="#94A3B8" /></mesh>
          <mesh position={[0.2, 0.34, -0.06]}><boxGeometry args={[0.16, 0.18, 0.12]} /><meshStandardMaterial color="#94A3B8" /></mesh>
          <mesh position={[0, -0.1, 0.32]}><boxGeometry args={[0.28, 0.22, 0.22]} /><meshStandardMaterial color="#94A3B8" /></mesh>
          <mesh position={[-0.14, 0.08, 0.25]}><boxGeometry args={[0.09, 0.09, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0.14, 0.08, 0.25]}><boxGeometry args={[0.09, 0.09, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>
        </group>
      </group>
    );
  }

  if (typeId === 'mc_cow') {
    return (
      <group>
        {[[-0.28, 0.52], [0.28, 0.52], [-0.28, -0.52], [0.28, -0.52]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.5, z]} castShadow={!isGhost}>
            <boxGeometry args={[0.26, 0.58, 0.26]} />
            <meshStandardMaterial color={c('#6D4C41')} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        <mesh position={[0, 0.04, -0.05]} castShadow={!isGhost}>
          <boxGeometry args={[0.88, 0.72, 1.4]} />
          <meshStandardMaterial color={c('#5D4037')} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0.45, 0.1, 0.1]}><boxGeometry args={[0.04, 0.34, 0.45]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
        <group position={[0, 0.36, 0.76]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.64, 0.62, 0.54]} />
            <meshStandardMaterial color={c('#5D4037')} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[-0.32, 0.3, -0.06]}><boxGeometry args={[0.12, 0.22, 0.12]} /><meshStandardMaterial color="#E2E8F0" /></mesh>
          <mesh position={[0.32, 0.3, -0.06]}><boxGeometry args={[0.12, 0.22, 0.12]} /><meshStandardMaterial color="#E2E8F0" /></mesh>
          <mesh position={[0, -0.14, 0.28]}><boxGeometry args={[0.46, 0.24, 0.04]} /><meshStandardMaterial color="#D7CCC8" /></mesh>
        </group>
      </group>
    );
  }

  if (typeId === 'mc_spider') {
    return (
      <group>
        {/* 거미 배 + 머리 */}
        <mesh position={[0, 0.04, -0.25]} castShadow={!isGhost}>
          <boxGeometry args={[0.88, 0.58, 0.92]} />
          <meshStandardMaterial color={c('#18181B')} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, 0, 0.45]} castShadow={!isGhost}>
          <boxGeometry args={[0.64, 0.46, 0.54]} />
          <meshStandardMaterial color={c('#27272A')} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 빛나는 빨간 거미 눈 4개 */}
        {[-0.2, -0.07, 0.07, 0.2].map((x, i) => (
          <mesh key={i} position={[x, 0.04, 0.73]}><boxGeometry args={[0.08, 0.08, 0.03]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.6} /></mesh>
        ))}
        {/* 양옆 다리 8개 */}
        {[-0.45, -0.15, 0.15, 0.45].map((z, i) => (
          <React.Fragment key={i}>
            <mesh position={[-0.72, -0.06, z]} rotation={[0, 0, 0.35]} castShadow={!isGhost}><boxGeometry args={[0.75, 0.12, 0.12]} /><meshStandardMaterial color="#18181B" /></mesh>
            <mesh position={[0.72, -0.06, z]} rotation={[0, 0, -0.35]} castShadow={!isGhost}><boxGeometry args={[0.75, 0.12, 0.12]} /><meshStandardMaterial color="#18181B" /></mesh>
          </React.Fragment>
        ))}
      </group>
    );
  }

  if (typeId === 'mc_horse') {
    return (
      <group>
        {/* 4개의 말 다리 */}
        {[[-0.26, 0.56], [0.26, 0.56], [-0.26, -0.56], [0.26, -0.56]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.62, z]} castShadow={!isGhost}>
            <boxGeometry args={[0.24, 0.72, 0.24]} />
            <meshStandardMaterial color={c('#94A3B8')} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 갈색+회색 말 몸통 + 꼬리 */}
        <mesh position={[0, -0.02, -0.05]} castShadow={!isGhost}>
          <boxGeometry args={[0.78, 0.64, 1.48]} />
          <meshStandardMaterial color={c('#7C4A27')} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, 0.02, -0.92]} rotation={[0.4, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.18, 0.18, 0.52]} />
          <meshStandardMaterial color="#94A3B8" />
        </mesh>
        {/* 목 & 말 머리 + 귀 2개 */}
        <mesh position={[0, 0.48, 0.56]} rotation={[0.25, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.42, 0.68, 0.36]} />
          <meshStandardMaterial color={c('#7C4A27')} transparent={transparent} opacity={opacity} />
        </mesh>
        <group position={[0, 0.76, 0.78]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.44, 0.38, 0.64]} />
            <meshStandardMaterial color={c('#6D4C41')} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[-0.14, 0.26, -0.18]}><boxGeometry args={[0.12, 0.18, 0.12]} /><meshStandardMaterial color="#5D4037" /></mesh>
          <mesh position={[0.14, 0.26, -0.18]}><boxGeometry args={[0.12, 0.18, 0.12]} /><meshStandardMaterial color="#5D4037" /></mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 9. 인간형 마인크래프트 미니피규어 11종
  // --------------------------------------------------------------------------
  const humanoid = (() => {
    switch (typeId) {
      case 'mc_diamond_steve':
        return { pants: '#38BDF8', torso: '#38BDF8', arms: '#38BDF8', skin: '#D4A373', hair: '#38BDF8', eye: '#1E293B', weapon: 'diamond_sword' };
      case 'mc_gold_steve':
        return { pants: '#B45309', torso: '#F59E0B', arms: '#F59E0B', skin: '#D4A373', hair: '#4E342E', eye: '#1E293B', weapon: 'gold_sword' };
      case 'mc_alex':
        return { pants: '#5D4037', torso: '#4CAF50', arms: '#66BB6A', skin: '#F5CBA7', hair: '#EA580C', eye: '#1B8A3D', weapon: 'bow' };
      case 'mc_iron_archer':
        return { pants: '#1E3A8A', torso: '#64748B', arms: '#1D4ED8', skin: '#D4A373', hair: '#64748B', eye: '#1E293B', weapon: 'bow' };
      case 'mc_herobrine':
        return { pants: '#312E81', torso: '#06B6D4', arms: '#06B6D4', skin: '#D4A373', hair: '#4E342E', eye: '#FFFFFF', weapon: 'none' };
      case 'mc_zombie':
        return { pants: '#312E81', torso: '#0284C7', arms: '#0284C7', skin: '#4CAF50', hair: '#2E7D32', eye: '#111827', weapon: 'stone_sword' };
      case 'mc_pigman':
        return { pants: '#F48FB1', torso: '#F48FB1', arms: '#F48FB1', skin: '#F48FB1', hair: '#4CAF50', eye: '#111827', weapon: 'pickaxe' };
      case 'mc_skeleton':
        return { pants: '#F1F5F9', torso: '#E2E8F0', arms: '#F1F5F9', skin: '#F8FAFC', hair: '#E2E8F0', eye: '#111827', weapon: 'pickaxe' };
      case 'mc_wither_skeleton':
        return { pants: '#18181B', torso: '#27272A', arms: '#18181B', skin: '#1F2937', hair: '#18181B', eye: '#E2E8F0', weapon: 'stone_sword' };
      case 'mc_witch':
        return { pants: '#3B0764', torso: '#6B21A8', arms: '#6B21A8', skin: '#F5CBA7', hair: '#1E293B', eye: '#111827', weapon: 'none' };
      case 'mc_villager':
      default:
        return { pants: '#4E342E', torso: '#F8FAFC', arms: '#F1F5F9', skin: '#D4A373', hair: '#8D6E63', eye: '#1B8A3D', weapon: 'none' };
    }
  })();

  return (
    <group>
      {/* 두 다리 */}
      {[-0.16, 0.16].map((x, i) => (
        <mesh key={i} position={[x, -0.82, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.26, 0.74, 0.32]} />
          <meshStandardMaterial color={c(humanoid.pants)} roughness={0.35} transparent={transparent} opacity={opacity} />
        </mesh>
      ))}
      {/* 상체 */}
      <mesh position={[0, -0.05, 0]} castShadow={!isGhost}>
        <boxGeometry args={[0.62, 0.74, 0.36]} />
        <meshStandardMaterial color={c(humanoid.torso)} roughness={0.32} transparent={transparent} opacity={opacity} />
      </mesh>
      {/* 양팔 */}
      {[-0.41, 0.41].map((x, i) => (
        <mesh key={i} position={[x, -0.05, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.18, 0.68, 0.24]} />
          <meshStandardMaterial color={c(humanoid.arms)} roughness={0.32} transparent={transparent} opacity={opacity} />
        </mesh>
      ))}

      {/* 네모난 마인크래프트 머리 */}
      <group position={[0, 0.62, 0]}>
        <mesh castShadow={!isGhost}>
          <boxGeometry args={[0.56, 0.56, 0.56]} />
          <meshStandardMaterial color={c(humanoid.skin)} roughness={0.32} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 머리카락 또는 다이아몬드 투구 */}
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[0.59, 0.16, 0.59]} />
          <meshStandardMaterial color={c(humanoid.hair)} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 눈 2개 (히로빈은 빛나는 하얀 눈!) */}
        <mesh position={[-0.13, 0.02, 0.29]}>
          <boxGeometry args={[0.12, 0.08, 0.02]} />
          <meshStandardMaterial color={humanoid.eye} emissive={typeId === 'mc_herobrine' ? '#FFFFFF' : '#000000'} emissiveIntensity={typeId === 'mc_herobrine' ? 0.9 : 0} />
        </mesh>
        <mesh position={[0.13, 0.02, 0.29]}>
          <boxGeometry args={[0.12, 0.08, 0.02]} />
          <meshStandardMaterial color={humanoid.eye} emissive={typeId === 'mc_herobrine' ? '#FFFFFF' : '#000000'} emissiveIntensity={typeId === 'mc_herobrine' ? 0.9 : 0} />
        </mesh>

        {/* 주민 & 마녀의 긴 코! */}
        {(typeId === 'mc_villager' || typeId === 'mc_witch') && (
          <mesh position={[0, -0.08, 0.34]}>
            <boxGeometry args={[0.14, 0.26, 0.14]} />
            <meshStandardMaterial color={c(humanoid.skin)} />
          </mesh>
        )}

        {/* 마녀의 검정 뾰족 모자 + 초록 띠! */}
        {typeId === 'mc_witch' && (
          <group position={[0, 0.34, 0]}>
            <mesh><boxGeometry args={[0.8, 0.08, 0.8]} /><meshStandardMaterial color="#18181B" /></mesh>
            <mesh position={[0, 0.14, 0]}><boxGeometry args={[0.48, 0.18, 0.48]} /><meshStandardMaterial color="#16A34A" /></mesh>
            <mesh position={[0, 0.34, 0]}><coneGeometry args={[0.26, 0.38, 4]} /><meshStandardMaterial color="#18181B" /></mesh>
          </group>
        )}
      </group>

      {/* 무기 & 장비 (검 / 활 / 곡괭이) */}
      {(humanoid.weapon === 'diamond_sword' || humanoid.weapon === 'gold_sword' || humanoid.weapon === 'stone_sword') && (
        <group position={[0.48, -0.18, 0.34]} rotation={[Math.PI / 4, 0, 0]}>
          <mesh position={[0, -0.12, 0]}><boxGeometry args={[0.08, 0.22, 0.08]} /><meshStandardMaterial color="#5D4037" /></mesh>
          <mesh position={[0, 0.02, 0]}><boxGeometry args={[0.28, 0.08, 0.08]} /><meshStandardMaterial color={humanoid.weapon === 'gold_sword' ? '#F59E0B' : humanoid.weapon === 'diamond_sword' ? '#0284C7' : '#475569'} /></mesh>
          <mesh position={[0, 0.38, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.11, 0.68, 0.05]} />
            <meshStandardMaterial
              color={humanoid.weapon === 'gold_sword' ? '#FACC15' : humanoid.weapon === 'diamond_sword' ? '#38BDF8' : '#64748B'}
              metalness={0.4}
              roughness={0.2}
            />
          </mesh>
        </group>
      )}

      {humanoid.weapon === 'bow' && (
        <group position={[0.48, -0.08, 0.32]}>
          <mesh rotation={[0, 0, 0.25]}><boxGeometry args={[0.08, 0.72, 0.08]} /><meshStandardMaterial color="#6D4C41" /></mesh>
          <mesh position={[0.08, 0, -0.1]}><boxGeometry args={[0.03, 0.68, 0.03]} /><meshStandardMaterial color="#E2E8F0" /></mesh>
        </group>
      )}

      {humanoid.weapon === 'pickaxe' && (
        <group position={[0.48, -0.12, 0.32]} rotation={[Math.PI / 5, 0, 0]}>
          <mesh><boxGeometry args={[0.08, 0.72, 0.08]} /><meshStandardMaterial color="#6D4C41" /></mesh>
          <mesh position={[0, 0.32, 0]}><boxGeometry args={[0.56, 0.12, 0.1]} /><meshStandardMaterial color="#334155" /></mesh>
        </group>
      )}
    </group>
  );
};
