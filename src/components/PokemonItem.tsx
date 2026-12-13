import React from 'react';

interface PokemonItemProps {
  typeId: string;
  isGhost?: boolean;
  isEraseHover?: boolean;
}

/**
 * 레고 포켓몬 시리즈 (72151 이브이 · 72152 피카츄 & 몬스터볼 · 72153 3대장 · 40892 관동 배지 컬렉션) 16종 3D 컴포넌트
 * - 모든 포켓몬·트레이너·몬스터볼·배지케이스의 바닥면이 격자 기준 바닥(-halfH)에 정확히 닿도록 설계되었습니다.
 * - 지우개 호버 시 빨강 강조, 고스트 미리보기 시 반투명 효과를 동일하게 적용합니다.
 */
export const PokemonItem: React.FC<PokemonItemProps> = ({
  typeId,
  isGhost = false,
  isEraseHover = false,
}) => {
  const transparent = isGhost || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : 1;
  const c = (hex: string) => (isEraseHover ? '#FF3B30' : hex);

  // --------------------------------------------------------------------------
  // 1. 피카츄 (레고 72152 스타일: 2×2, 높이 5 / worldHeight=2.0, halfH=1.0)
  //    - 방패형 빨간 볼, 쫑긋한 검은 끝 긴 귀, 등 갈색 줄무늬, 지그재그 번개 꼬리!
  // --------------------------------------------------------------------------
  if (typeId === 'poke_pikachu') {
    const yellow = c('#FFD502');
    const brown = c('#7C4A27');
    const cheek = c('#E3000B');
    const dark = c('#18181B');

    return (
      <group>
        {/* 두 발 (바닥 -1.00 정확히 밀착!) */}
        {[-0.3, 0.3].map((fx, i) => (
          <mesh key={i} position={[fx, -0.92, 0.2]} castShadow={!isGhost}>
            <boxGeometry args={[0.26, 0.16, 0.42]} />
            <meshStandardMaterial color={yellow} roughness={0.34} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}

        {/* 통통한 노란 몸통 + 하체 둥근 실루엣 */}
        <mesh position={[0, -0.42, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.92, 0.88, 0.82]} />
          <meshStandardMaterial color={yellow} roughness={0.32} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 등 뒤 갈색 가로 줄무늬 2줄 */}
        {[-0.52, -0.24].map((sy, i) => (
          <mesh key={i} position={[0, sy, -0.42]}>
            <boxGeometry args={[0.74, 0.11, 0.05]} />
            <meshStandardMaterial color={brown} roughness={0.45} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}

        {/* 앞쪽으로 뻗은 귀여운 양팔 */}
        {[-0.52, 0.52].map((ax, i) => (
          <mesh
            key={i}
            position={[ax, -0.2, 0.25]}
            rotation={[0.45, 0, i === 0 ? 0.25 : -0.25]}
            castShadow={!isGhost}
          >
            <boxGeometry args={[0.2, 0.42, 0.22]} />
            <meshStandardMaterial color={yellow} roughness={0.34} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}

        {/* 머리 그룹 (방패 스타일 빨간 볼 + 반짝이는 눈 + 검은 끝 긴 귀!) */}
        <group position={[0, 0.34, 0.04]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.96, 0.78, 0.88]} />
            <meshStandardMaterial color={yellow} roughness={0.32} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 눈 & 흰색 반짝임 + 작은 코 + W 입 */}
          {[-0.22, 0.22].map((ex, i) => (
            <group key={i} position={[ex, 0.08, 0.45]}>
              <mesh>
                <cylinderGeometry args={[0.1, 0.1, 0.04, 14]} />
                <meshStandardMaterial color={dark} />
              </mesh>
              <mesh position={[0.02, 0.03, 0.025]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.035, 0.035, 0.02, 10]} />
                <meshStandardMaterial color="#FFFFFF" />
              </mesh>
            </group>
          ))}
          {/* 코 */}
          <mesh position={[0, -0.02, 0.45]}>
            <boxGeometry args={[0.09, 0.06, 0.04]} />
            <meshStandardMaterial color={dark} />
          </mesh>
          {/* 입 */}
          <mesh position={[0, -0.14, 0.45]}>
            <boxGeometry args={[0.22, 0.05, 0.03]} />
            <meshStandardMaterial color="#991B1B" />
          </mesh>
          {/* 입체 빨간 볼 2개 (레고 72152 방패 브릭 느낌) */}
          {[-0.36, 0.36].map((cx, i) => (
            <mesh key={i} position={[cx, -0.1, 0.43]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.14, 0.14, 0.06, 16]} />
              <meshStandardMaterial color={cheek} roughness={0.3} transparent={transparent} opacity={opacity} />
            </mesh>
          ))}

          {/* 쫑긋한 긴 귀 2개 (검은 끝부분!) */}
          {[
            { x: -0.34, rz: 0.36 },
            { x: 0.34, rz: -0.36 },
          ].map((ear, i) => (
            <group key={i} position={[ear.x, 0.56, 0]} rotation={[0, 0, ear.rz]}>
              <mesh position={[0, 0, 0]} castShadow={!isGhost}>
                <boxGeometry args={[0.22, 0.42, 0.2]} />
                <meshStandardMaterial color={yellow} roughness={0.32} transparent={transparent} opacity={opacity} />
              </mesh>
              <mesh position={[0, 0.31, 0]} castShadow={!isGhost}>
                <coneGeometry args={[0.15, 0.24, 4]} />
                <meshStandardMaterial color={dark} roughness={0.35} transparent={transparent} opacity={opacity} />
              </mesh>
            </group>
          ))}
        </group>

        {/* 뒤쪽 계단식 번개 꼬리 */}
        <group position={[0.1, -0.5, -0.58]} rotation={[0.22, -0.18, 0.2]}>
          <mesh position={[0, 0, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.12, 0.24, 0.22]} />
            <meshStandardMaterial color={brown} />
          </mesh>
          <mesh position={[0.12, 0.24, -0.12]} castShadow={!isGhost}>
            <boxGeometry args={[0.12, 0.34, 0.24]} />
            <meshStandardMaterial color={yellow} />
          </mesh>
          <mesh position={[0.28, 0.52, -0.26]} castShadow={!isGhost}>
            <boxGeometry args={[0.12, 0.42, 0.42]} />
            <meshStandardMaterial color={yellow} />
          </mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 2. 이브이 (레고 72151 스타일: 2×2, 높이 5 / worldHeight=2.0, halfH=1.0)
  //    - 풍성한 크림색 목 털, 분홍 육구 발바닥, 큰 귀 & 끝이 밝은 폭신 꼬리!
  // --------------------------------------------------------------------------
  if (typeId === 'poke_eevee') {
    const fur = c('#A66B38');
    const cream = c('#F5E6C8');
    const darkBrown = c('#4A2C14');
    const dark = c('#18181B');

    return (
      <group>
        {/* 4개의 네 발 + 발바닥 분홍 포인트 (바닥 -1.00 정확히 밀착!) */}
        {[
          [-0.3, 0.34],
          [0.3, 0.34],
          [-0.3, -0.34],
          [0.3, -0.34],
        ].map(([lx, lz], i) => (
          <group key={i} position={[lx, -0.76, lz]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.24, 0.48, 0.24]} />
              <meshStandardMaterial color={fur} roughness={0.42} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.225, 0.04]}>
              <boxGeometry args={[0.22, 0.03, 0.18]} />
              <meshStandardMaterial color="#F472B6" />
            </mesh>
          </group>
        ))}

        {/* 몸통 */}
        <mesh position={[0, -0.36, -0.02]} castShadow={!isGhost}>
          <boxGeometry args={[0.78, 0.56, 0.92]} />
          <meshStandardMaterial color={fur} roughness={0.42} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 풍성한 크림색 목 털 (다층 브릭 카라) */}
        <mesh position={[0, -0.06, 0.34]} castShadow={!isGhost}>
          <boxGeometry args={[0.96, 0.36, 0.64]} />
          <meshStandardMaterial color={cream} roughness={0.4} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.22, 0.54]} rotation={[0.28, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.72, 0.32, 0.28]} />
          <meshStandardMaterial color={cream} roughness={0.4} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 귀여운 머리 & 초롱초롱한 큰 눈 + 큰 뾰족 귀 2개 */}
        <group position={[0, 0.34, 0.28]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.84, 0.72, 0.78]} />
            <meshStandardMaterial color={fur} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 눈 & 흰 하이라이트 */}
          {[-0.2, 0.2].map((ex, i) => (
            <group key={i} position={[ex, 0.06, 0.4]}>
              <mesh>
                <boxGeometry args={[0.14, 0.18, 0.04]} />
                <meshStandardMaterial color={dark} />
              </mesh>
              <mesh position={[0.02, 0.04, 0.02]}>
                <boxGeometry args={[0.06, 0.06, 0.02]} />
                <meshStandardMaterial color="#FFFFFF" />
              </mesh>
            </group>
          ))}
          {/* 코 & 웃는 입 */}
          <mesh position={[0, -0.06, 0.4]}>
            <boxGeometry args={[0.1, 0.06, 0.04]} />
            <meshStandardMaterial color={dark} />
          </mesh>
          <mesh position={[0, -0.15, 0.4]}>
            <boxGeometry args={[0.16, 0.05, 0.03]} />
            <meshStandardMaterial color="#9F1239" />
          </mesh>

          {/* 큰 귀 2개 (바깥 갈색 + 안쪽 진갈색) */}
          {[
            { x: -0.34, rz: 0.32 },
            { x: 0.34, rz: -0.32 },
          ].map((ear, i) => (
            <group key={i} position={[ear.x, 0.52, -0.02]} rotation={[0, 0, ear.rz]}>
              <mesh castShadow={!isGhost}>
                <boxGeometry args={[0.26, 0.52, 0.14]} />
                <meshStandardMaterial color={fur} roughness={0.4} transparent={transparent} opacity={opacity} />
              </mesh>
              <mesh position={[0, 0, 0.06]}>
                <boxGeometry args={[0.16, 0.38, 0.05]} />
                <meshStandardMaterial color={darkBrown} />
              </mesh>
              <mesh position={[0, 0.34, 0]}>
                <coneGeometry args={[0.15, 0.2, 4]} />
                <meshStandardMaterial color={fur} />
              </mesh>
            </group>
          ))}
        </group>

        {/* 끝이 크림색인 크고 폭신한 꼬리 */}
        <group position={[0, -0.12, -0.62]} rotation={[-0.45, 0, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.42, 0.52, 0.42]} />
            <meshStandardMaterial color={fur} roughness={0.42} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0.34, -0.05]} castShadow={!isGhost}>
            <boxGeometry args={[0.46, 0.32, 0.44]} />
            <meshStandardMaterial color={cream} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 3. 리자몽 (레고 72153 3대장: 3×4, 높이 7 / worldHeight=2.8, halfH=1.4)
  //    - 바깥 주황 + 안쪽 청록 양면 투톤 날개, 꼬리 불꽃 & 입안 화염 브레스!
  // --------------------------------------------------------------------------
  if (typeId === 'poke_charizard') {
    const orange = c('#F06418');
    const cream = c('#F6E09D');
    const teal = c('#0F766E');
    const flame = c('#FF5500');

    return (
      <group>
        {/* 두 굵은 뒷다리 + 흰 발톱 3개 (바닥 -1.40 정확히 밀착!) */}
        {[-0.55, 0.55].map((lx, i) => (
          <group key={i} position={[lx, -1.04, -0.1]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.46, 0.56, 0.56]} />
              <meshStandardMaterial color={orange} roughness={0.38} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.28, 0.14]} castShadow={!isGhost}>
              <boxGeometry args={[0.5, 0.16, 0.62]} />
              <meshStandardMaterial color={orange} roughness={0.38} transparent={transparent} opacity={opacity} />
            </mesh>
            {[-0.14, 0, 0.14].map((cx, ci) => (
              <mesh key={ci} position={[cx, -0.32, 0.48]} rotation={[Math.PI / 2, 0, 0]}>
                <coneGeometry args={[0.05, 0.12, 4]} />
                <meshStandardMaterial color="#FFFFFF" />
              </mesh>
            ))}
          </group>
        ))}

        {/* 튼튼한 몸통 + 크림색 배 */}
        <mesh position={[0, -0.34, -0.05]} rotation={[-0.18, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.18, 1.15, 1.18]} />
          <meshStandardMaterial color={orange} roughness={0.36} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.38, 0.45]} rotation={[-0.18, 0, 0]}>
          <boxGeometry args={[0.88, 0.92, 0.34]} />
          <meshStandardMaterial color={cream} roughness={0.42} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 양 앞팔 */}
        {[-0.68, 0.68].map((ax, i) => (
          <mesh key={i} position={[ax, -0.16, 0.42]} rotation={[0.48, 0, i === 0 ? 0.25 : -0.25]} castShadow={!isGhost}>
            <boxGeometry args={[0.24, 0.66, 0.24]} />
            <meshStandardMaterial color={orange} roughness={0.38} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}

        {/* 긴 목 & 드래곤 머리 + 뿔 2개 + 벌린 턱 & 화염 브레스! */}
        <mesh position={[0, 0.46, 0.36]} rotation={[0.22, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.58, 0.72, 0.56]} />
          <meshStandardMaterial color={orange} roughness={0.36} transparent={transparent} opacity={opacity} />
        </mesh>
        <group position={[0, 0.92, 0.68]}>
          {/* 윗머리 + 주둥이 */}
          <mesh position={[0, 0.06, 0.16]} castShadow={!isGhost}>
            <boxGeometry args={[0.68, 0.4, 0.88]} />
            <meshStandardMaterial color={orange} roughness={0.36} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 벌린 아랫턱 */}
          <mesh position={[0, -0.2, 0.18]} rotation={[0.22, 0, 0]}>
            <boxGeometry args={[0.56, 0.16, 0.76]} />
            <meshStandardMaterial color={orange} />
          </mesh>
          {/* 뒷머리 2개 뿔 */}
          {[-0.2, 0.2].map((hx, i) => (
            <mesh key={i} position={[hx, 0.34, -0.22]} rotation={[-0.45, 0, 0]} castShadow={!isGhost}>
              <coneGeometry args={[0.1, 0.34, 5]} />
              <meshStandardMaterial color={orange} />
            </mesh>
          ))}
          {/* 푸른 빛 눈 */}
          {[-0.35, 0.35].map((ex, i) => (
            <mesh key={i} position={[ex, 0.14, 0.18]}>
              <boxGeometry args={[0.04, 0.12, 0.14]} />
              <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.4} />
            </mesh>
          ))}
          {/* 입안 투명 화염 브레스 이펙트! */}
          <mesh position={[0, -0.05, 0.82]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.22, 0.75, 8]} />
            <meshStandardMaterial color={flame} emissive="#FF7A00" emissiveIntensity={0.85} transparent opacity={0.82} />
          </mesh>
          <mesh position={[0, -0.05, 0.68]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.14, 0.45, 8]} />
            <meshStandardMaterial color="#FDE047" emissive="#FACC15" emissiveIntensity={0.95} transparent opacity={0.9} />
          </mesh>
        </group>

        {/* 거대한 투톤 날개 2장 (바깥 주황 프레임 + 안쪽 청록 날개막) */}
        {[
          { x: -0.92, ry: 0.42, rz: 0.25 },
          { x: 0.92, ry: -0.42, rz: -0.25 },
        ].map((wing, i) => (
          <group key={i} position={[wing.x, 0.38, -0.46]} rotation={[0.15, wing.ry, wing.rz]}>
            {/* 주황 뼈대 */}
            <mesh position={[0, 0.38, 0]} castShadow={!isGhost}>
              <boxGeometry args={[1.18, 0.16, 0.14]} />
              <meshStandardMaterial color={orange} />
            </mesh>
            {/* 청록색 패브릭 날개막 */}
            <mesh position={[0, -0.04, 0]} castShadow={!isGhost}>
              <boxGeometry args={[1.12, 0.82, 0.08]} />
              <meshStandardMaterial color={teal} roughness={0.55} transparent={transparent} opacity={opacity} />
            </mesh>
          </group>
        ))}

        {/* 긴 꼬리 & 꼬리 끝 활활 타오르는 불꽃 */}
        <mesh position={[0, -0.78, -0.98]} rotation={[0.25, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.42, 0.38, 1.25]} />
          <meshStandardMaterial color={orange} />
        </mesh>
        <group position={[0, -0.44, -1.62]}>
          <mesh>
            <coneGeometry args={[0.24, 0.56, 8]} />
            <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={0.75} transparent opacity={0.86} />
          </mesh>
          <mesh position={[0, -0.04, 0]}>
            <coneGeometry args={[0.14, 0.38, 8]} />
            <meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={0.95} />
          </mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 4. 거북왕 (레고 72153 3대장: 3×3, 높이 6 / worldHeight=2.4, halfH=1.2)
  //    - 갈색 육각형 등껍질 + 하얀 테두리, 양 어깨 쌍물대포 & 투명 물줄기 이펙트!
  // --------------------------------------------------------------------------
  if (typeId === 'poke_blastoise') {
    const blue = c('#2563EB');
    const cream = c('#F6E09D');
    const shell = c('#7C4A27');
    const cannon = c('#94A3B8');

    return (
      <group>
        {/* 두 굵은 다리 (바닥 -1.20 정확히 밀착!) */}
        {[-0.55, 0.55].map((lx, i) => (
          <group key={i} position={[lx, -0.92, 0.08]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.52, 0.4, 0.58]} />
              <meshStandardMaterial color={blue} roughness={0.36} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.2, 0.14]} castShadow={!isGhost}>
              <boxGeometry args={[0.56, 0.16, 0.64]} />
              <meshStandardMaterial color={blue} />
            </mesh>
            {[-0.14, 0.14].map((cx, ci) => (
              <mesh key={ci} position={[cx, -0.22, 0.48]} rotation={[Math.PI / 2, 0, 0]}>
                <boxGeometry args={[0.1, 0.1, 0.12]} />
                <meshStandardMaterial color="#FFFFFF" />
              </mesh>
            ))}
          </group>
        ))}

        {/* 거대한 둥근 배 + 몸통 */}
        <mesh position={[0, -0.22, 0.12]} castShadow={!isGhost}>
          <boxGeometry args={[1.42, 1.18, 1.05]} />
          <meshStandardMaterial color={blue} roughness={0.36} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.26, 0.62]}>
          <boxGeometry args={[1.1, 1.04, 0.22]} />
          <meshStandardMaterial color={cream} roughness={0.42} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 등껍질 (하얀 테두리 + 갈색 등판 + 육각 블록 요철 5개) */}
        <mesh position={[0, -0.1, -0.45]} castShadow={!isGhost}>
          <boxGeometry args={[1.56, 1.38, 0.42]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.1, -0.64]} castShadow={!isGhost}>
          <boxGeometry args={[1.38, 1.2, 0.36]} />
          <meshStandardMaterial color={shell} roughness={0.46} transparent={transparent} opacity={opacity} />
        </mesh>
        {[
          [0, 0.16],
          [-0.36, -0.18],
          [0.36, -0.18],
          [0, -0.46],
        ].map(([sx, sy], i) => (
          <mesh key={i} position={[sx, sy, -0.84]} rotation={[Math.PI / 2, 0, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.24, 0.24, 0.12, 6]} />
            <meshStandardMaterial color="#653B1E" roughness={0.5} />
          </mesh>
        ))}

        {/* 양팔 + 팔 주변 물 이펙트 */}
        {[-0.86, 0.86].map((ax, i) => (
          <mesh key={i} position={[ax, -0.12, 0.36]} rotation={[0.42, 0, i === 0 ? 0.3 : -0.3]} castShadow={!isGhost}>
            <boxGeometry args={[0.32, 0.7, 0.32]} />
            <meshStandardMaterial color={blue} />
          </mesh>
        ))}

        {/* 등 양쪽 쌍물대포 캐논 + 투명 하늘색 물 분사 이펙트 2줄기! */}
        {[-0.58, 0.58].map((cx, i) => (
          <group key={i} position={[cx, 0.58, -0.25]} rotation={[0.45, i === 0 ? 0.1 : -0.1, 0]}>
            <mesh castShadow={!isGhost}>
              <cylinderGeometry args={[0.19, 0.22, 0.68, 14]} />
              <meshStandardMaterial color={cannon} metalness={0.55} roughness={0.25} />
            </mesh>
            {/* 투명 물 분사 이펙트 */}
            <mesh position={[0, 0.62, 0]}>
              <cylinderGeometry args={[0.12, 0.2, 0.72, 12]} />
              <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.45} transparent opacity={0.76} />
            </mesh>
          </group>
        ))}

        {/* 머리 & 턱 + 뾰족 귀 2개 */}
        <group position={[0, 0.62, 0.34]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.88, 0.64, 0.84]} />
            <meshStandardMaterial color={blue} roughness={0.34} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, -0.22, 0.22]}>
            <boxGeometry args={[0.76, 0.22, 0.54]} />
            <meshStandardMaterial color={cream} />
          </mesh>
          {[-0.36, 0.36].map((ex, i) => (
            <mesh key={i} position={[ex, 0.38, -0.12]} rotation={[0, 0, i === 0 ? 0.35 : -0.35]}>
              <coneGeometry args={[0.14, 0.28, 4]} />
              <meshStandardMaterial color={blue} />
            </mesh>
          ))}
          {[-0.24, 0.24].map((ex, i) => (
            <mesh key={i} position={[ex, 0.08, 0.43]}>
              <boxGeometry args={[0.16, 0.12, 0.04]} />
              <meshStandardMaterial color="#FFFFFF" />
            </mesh>
          ))}
        </group>

        {/* 두툼한 꼬리 */}
        <mesh position={[0, -0.82, -0.82]} rotation={[0.35, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.42, 0.36, 0.62]} />
          <meshStandardMaterial color={blue} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 5. 이상해꽃 (레고 72153 3대장: 3×4, 높이 6 / worldHeight=2.4, halfH=1.2)
  //    - 굵은 갈색 줄기 + 초록 잎 4장 + 대형 5겹 분홍 꽃잎 + 벌린 입 속 혀 + 덩굴채찍!
  // --------------------------------------------------------------------------
  if (typeId === 'poke_venusaur') {
    const teal = c('#2A9D8F');
    const spot = c('#1E6B61');
    const leaf = c('#22C55E');
    const petal = c('#F43F5E');

    return (
      <group>
        {/* 4개의 묵직한 다리 + 흰 발톱 (바닥 -1.20 정확히 밀착!) */}
        {[
          [-0.64, 0.62],
          [0.64, 0.62],
          [-0.64, -0.62],
          [0.64, -0.62],
        ].map(([lx, lz], i) => (
          <group key={i} position={[lx, -0.88, lz]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.46, 0.64, 0.46]} />
              <meshStandardMaterial color={teal} roughness={0.4} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.26, 0.24]}>
              <boxGeometry args={[0.36, 0.1, 0.12]} />
              <meshStandardMaterial color="#F8FAFC" />
            </mesh>
          </group>
        ))}

        {/* 넓고 단단한 청록색 몸통 */}
        <mesh position={[0, -0.36, -0.05]} castShadow={!isGhost}>
          <boxGeometry args={[1.65, 0.78, 1.72]} />
          <meshStandardMaterial color={teal} roughness={0.4} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 피부 반점 */}
        {[-0.78, 0.78].map((sx, i) => (
          <mesh key={i} position={[sx, -0.3, -0.18]}>
            <boxGeometry args={[0.08, 0.34, 0.48]} />
            <meshStandardMaterial color={spot} />
          </mesh>
        ))}

        {/* 좌우 뻗어 나온 덩굴채찍 2개 */}
        {[-1.08, 1.08].map((vx, i) => (
          <mesh
            key={i}
            position={[vx, -0.08, 0.46]}
            rotation={[0.2, i === 0 ? -0.55 : 0.55, i === 0 ? 0.35 : -0.35]}
            castShadow={!isGhost}
          >
            <boxGeometry args={[0.85, 0.14, 0.14]} />
            <meshStandardMaterial color="#16A34A" />
          </mesh>
        ))}

        {/* 등 위 굵은 갈색 줄기 + 초록 야자잎 4장 + 대형 분홍 꽃 */}
        <group position={[0, 0.42, -0.18]}>
          <mesh castShadow={!isGhost}>
            <cylinderGeometry args={[0.32, 0.38, 0.85, 12]} />
            <meshStandardMaterial color="#7C4A27" roughness={0.5} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 초록 잎 4장 (방사형 펼침) */}
          {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((ang, i) => (
            <group key={i} rotation={[0, ang, 0]}>
              <mesh position={[0.72, -0.02, 0]} rotation={[0, 0, -0.2]} castShadow={!isGhost}>
                <boxGeometry args={[1.05, 0.1, 0.44]} />
                <meshStandardMaterial color={leaf} roughness={0.38} transparent={transparent} opacity={opacity} />
              </mesh>
            </group>
          ))}
          {/* 5겹 분홍 꽃잎 + 노란 중앙 꽃술 */}
          {[0, 1, 2, 3, 4].map((idx) => (
            <group key={idx} rotation={[0, (idx * Math.PI * 2) / 5, 0]}>
              <mesh position={[0.58, 0.36, 0]} rotation={[0, 0, 0.28]} castShadow={!isGhost}>
                <boxGeometry args={[0.86, 0.12, 0.56]} />
                <meshStandardMaterial color={petal} roughness={0.34} transparent={transparent} opacity={opacity} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 0.48, 0]}>
            <cylinderGeometry args={[0.32, 0.34, 0.24, 14]} />
            <meshStandardMaterial color="#FACC15" roughness={0.35} />
          </mesh>
        </group>

        {/* 넓은 얼굴 + 붉은 눈 + 벌린 입과 분홍 혀 */}
        <group position={[0, -0.14, 1.02]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[1.28, 0.72, 0.72]} />
            <meshStandardMaterial color={teal} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 붉은 눈 */}
          {[-0.36, 0.36].map((ex, i) => (
            <mesh key={i} position={[ex, 0.16, 0.37]}>
              <boxGeometry args={[0.18, 0.14, 0.04]} />
              <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={0.3} />
            </mesh>
          ))}
          {/* 벌린 입 속 분홍 혀 & 송곳니 */}
          <mesh position={[0, -0.18, 0.38]}>
            <boxGeometry args={[0.86, 0.18, 0.16]} />
            <meshStandardMaterial color="#FB7185" />
          </mesh>
          {[-0.32, 0.32].map((tx, i) => (
            <mesh key={i} position={[tx, -0.08, 0.44]}>
              <coneGeometry args={[0.06, 0.14, 4]} />
              <meshStandardMaterial color="#FFFFFF" />
            </mesh>
          ))}
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 6. 파이리 (스타터 불꽃: 1×2, 높이 4 / worldHeight=1.6, halfH=0.8)
  // --------------------------------------------------------------------------
  if (typeId === 'poke_charmander') {
    const orange = c('#F97316');
    const cream = c('#FEF3C7');
    return (
      <group>
        {/* 두 발 (바닥 -0.80 밀착) */}
        {[-0.2, 0.2].map((fx, i) => (
          <mesh key={i} position={[fx, -0.74, 0.16]} castShadow={!isGhost}>
            <boxGeometry args={[0.2, 0.12, 0.3]} />
            <meshStandardMaterial color={orange} />
          </mesh>
        ))}
        <mesh position={[0, -0.34, 0.06]} castShadow={!isGhost}>
          <boxGeometry args={[0.62, 0.68, 0.56]} />
          <meshStandardMaterial color={orange} />
        </mesh>
        <mesh position={[0, -0.36, 0.28]}>
          <boxGeometry args={[0.46, 0.52, 0.16]} />
          <meshStandardMaterial color={cream} />
        </mesh>
        {/* 머리 & 큰 눈 */}
        <group position={[0, 0.28, 0.14]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.64, 0.56, 0.62]} />
            <meshStandardMaterial color={orange} />
          </mesh>
          {[-0.18, 0.18].map((ex, i) => (
            <mesh key={i} position={[ex, 0.06, 0.32]}>
              <boxGeometry args={[0.1, 0.14, 0.03]} />
              <meshStandardMaterial color="#0EA5E9" />
            </mesh>
          ))}
        </group>
        {/* 꼬리 & 끝 불꽃 */}
        <mesh position={[0, -0.46, -0.44]} rotation={[0.3, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.24, 0.24, 0.58]} />
          <meshStandardMaterial color={orange} />
        </mesh>
        <mesh position={[0, -0.24, -0.72]}>
          <coneGeometry args={[0.14, 0.34, 8]} />
          <meshStandardMaterial color="#FACC15" emissive="#FF5500" emissiveIntensity={0.85} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 7. 꼬부기 (스타터 물: 1×2, 높이 4 / worldHeight=1.6, halfH=0.8)
  // --------------------------------------------------------------------------
  if (typeId === 'poke_squirtle') {
    const aqua = c('#38BDF8');
    const shell = c('#92400E');
    const cream = c('#FEF08A');
    return (
      <group>
        {[-0.2, 0.2].map((fx, i) => (
          <mesh key={i} position={[fx, -0.74, 0.16]} castShadow={!isGhost}>
            <boxGeometry args={[0.2, 0.12, 0.3]} />
            <meshStandardMaterial color={aqua} />
          </mesh>
        ))}
        <mesh position={[0, -0.34, 0.1]} castShadow={!isGhost}>
          <boxGeometry args={[0.64, 0.68, 0.48]} />
          <meshStandardMaterial color={aqua} />
        </mesh>
        <mesh position={[0, -0.34, 0.32]}>
          <boxGeometry args={[0.5, 0.54, 0.12]} />
          <meshStandardMaterial color={cream} />
        </mesh>
        {/* 갈색 등껍질 */}
        <mesh position={[0, -0.32, -0.18]} castShadow={!isGhost}>
          <boxGeometry args={[0.68, 0.7, 0.24]} />
          <meshStandardMaterial color={shell} />
        </mesh>
        {/* 둥근 머리 */}
        <group position={[0, 0.28, 0.16]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.66, 0.56, 0.62]} />
            <meshStandardMaterial color={aqua} />
          </mesh>
          {[-0.18, 0.18].map((ex, i) => (
            <mesh key={i} position={[ex, 0.04, 0.32]}>
              <boxGeometry args={[0.1, 0.14, 0.03]} />
              <meshStandardMaterial color="#7C2D12" />
            </mesh>
          ))}
        </group>
        {/* 돌돌 말린 꼬리 */}
        <mesh position={[0, -0.45, -0.52]} rotation={[0, 0, Math.PI / 2]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.22, 0.22, 0.26, 14]} />
          <meshStandardMaterial color={aqua} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 8. 이상해씨 (스타터 풀: 2×2, 높이 3 / worldHeight=1.2, halfH=0.6)
  // --------------------------------------------------------------------------
  if (typeId === 'poke_bulbasaur') {
    const mint = c('#34D399');
    const bulb = c('#15803D');
    return (
      <group>
        {[
          [-0.3, 0.34],
          [0.3, 0.34],
          [-0.3, -0.34],
          [0.3, -0.34],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, -0.42, lz]} castShadow={!isGhost}>
            <boxGeometry args={[0.24, 0.36, 0.24]} />
            <meshStandardMaterial color={mint} />
          </mesh>
        ))}
        <mesh position={[0, -0.16, -0.02]} castShadow={!isGhost}>
          <boxGeometry args={[0.82, 0.44, 0.92]} />
          <meshStandardMaterial color={mint} />
        </mesh>
        {/* 등 위 진초록 씨앗 봉오리 */}
        <mesh position={[0, 0.24, -0.14]} castShadow={!isGhost}>
          <coneGeometry args={[0.42, 0.56, 8]} />
          <meshStandardMaterial color={bulb} roughness={0.42} />
        </mesh>
        {/* 넓은 얼굴 + 빨간 눈 */}
        <group position={[0, 0.02, 0.52]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.76, 0.48, 0.46]} />
            <meshStandardMaterial color={mint} />
          </mesh>
          {[-0.2, 0.2].map((ex, i) => (
            <mesh key={i} position={[ex, 0.06, 0.24]}>
              <boxGeometry args={[0.12, 0.12, 0.03]} />
              <meshStandardMaterial color="#EF4444" />
            </mesh>
          ))}
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 9. 전설의 뮤츠 (에스퍼 전설: 2×2, 높이 7 / worldHeight=2.8, halfH=1.4)
  // --------------------------------------------------------------------------
  if (typeId === 'poke_mewtwo') {
    const pale = c('#E9D5FF');
    const purple = c('#9333EA');
    const glow = c('#A855F7');
    return (
      <group>
        {/* 두 발 (바닥 -1.40 밀착!) */}
        {[-0.28, 0.28].map((lx, i) => (
          <group key={i} position={[lx, -1.04, 0.06]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.26, 0.58, 0.28]} />
              <meshStandardMaterial color={pale} roughness={0.3} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.29, 0.1]}>
              <boxGeometry args={[0.24, 0.14, 0.4]} />
              <meshStandardMaterial color={pale} />
            </mesh>
          </group>
        ))}
        {/* 하체 & 굵은 보라색 꼬리 */}
        <mesh position={[0, -0.48, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.62, 0.52, 0.52]} />
          <meshStandardMaterial color={purple} />
        </mesh>
        <mesh position={[0, -0.58, -0.62]} rotation={[0.45, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.24, 0.26, 1.05]} />
          <meshStandardMaterial color={purple} />
        </mesh>
        {/* 날렵한 가슴 & 양팔 + 빛나는 사이코 에너지 구슬 */}
        <mesh position={[0, 0.16, 0.02]} castShadow={!isGhost}>
          <boxGeometry args={[0.58, 0.72, 0.44]} />
          <meshStandardMaterial color={pale} />
        </mesh>
        {[-0.46, 0.46].map((ax, i) => (
          <group key={i} position={[ax, 0.2, 0.28]} rotation={[0.6, 0, i === 0 ? 0.2 : -0.2]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.16, 0.62, 0.16]} />
              <meshStandardMaterial color={pale} />
            </mesh>
            <mesh position={[0, -0.38, 0.12]}>
              <sphereGeometry args={[0.16, 12, 12]} />
              <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={0.85} transparent opacity={0.82} />
            </mesh>
          </group>
        ))}
        {/* 고양이형 2뿔 머리 & 보라 눈 */}
        <group position={[0, 0.82, 0.08]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.56, 0.52, 0.54]} />
            <meshStandardMaterial color={pale} />
          </mesh>
          {[-0.2, 0.2].map((hx, i) => (
            <mesh key={i} position={[hx, 0.36, -0.06]}>
              <boxGeometry args={[0.14, 0.26, 0.16]} />
              <meshStandardMaterial color={pale} />
            </mesh>
          ))}
          {[-0.14, 0.14].map((ex, i) => (
            <mesh key={i} position={[ex, 0.04, 0.28]}>
              <boxGeometry args={[0.12, 0.1, 0.03]} />
              <meshStandardMaterial color="#7E22CE" emissive="#A855F7" emissiveIntensity={0.45} />
            </mesh>
          ))}
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 10. 잠만보 (대형 거인 포켓몬: 3×3, 높이 5 / worldHeight=2.0, halfH=1.0)
  // --------------------------------------------------------------------------
  if (typeId === 'poke_snorlax') {
    const teal = c('#1E4E5F');
    const cream = c('#F7E7C6');
    return (
      <group>
        {/* 두 큰 크림색 발바닥 (바닥 -1.00 밀착!) */}
        {[-0.58, 0.58].map((fx, i) => (
          <mesh key={i} position={[fx, -0.86, 0.35]} castShadow={!isGhost}>
            <boxGeometry args={[0.48, 0.28, 0.58]} />
            <meshStandardMaterial color={cream} roughness={0.42} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 거대하고 둥근 배불뚝이 몸통 */}
        <mesh position={[0, -0.26, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.95, 1.38, 1.65]} />
          <meshStandardMaterial color={teal} roughness={0.44} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.28, 0.72]}>
          <boxGeometry args={[1.48, 1.12, 0.3]} />
          <meshStandardMaterial color={cream} roughness={0.44} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 양팔 */}
        {[-1.12, 1.12].map((ax, i) => (
          <mesh key={i} position={[ax, -0.18, 0.18]} rotation={[0.25, 0, i === 0 ? 0.35 : -0.35]} castShadow={!isGhost}>
            <boxGeometry args={[0.36, 0.72, 0.42]} />
            <meshStandardMaterial color={teal} />
          </mesh>
        ))}
        {/* 머리 & 뾰족 귀 + 감은 눈 `ㅡ ㅡ` */}
        <group position={[0, 0.56, 0.22]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[1.05, 0.74, 0.92]} />
            <meshStandardMaterial color={teal} />
          </mesh>
          <mesh position={[0, -0.04, 0.41]}>
            <boxGeometry args={[0.84, 0.52, 0.14]} />
            <meshStandardMaterial color={cream} />
          </mesh>
          {[-0.36, 0.36].map((ex, i) => (
            <mesh key={i} position={[ex, 0.42, 0]}>
              <coneGeometry args={[0.16, 0.28, 4]} />
              <meshStandardMaterial color={teal} />
            </mesh>
          ))}
          {[-0.22, 0.22].map((ex, i) => (
            <mesh key={i} position={[ex, 0.06, 0.49]}>
              <boxGeometry args={[0.18, 0.05, 0.02]} />
              <meshStandardMaterial color="#1E293B" />
            </mesh>
          ))}
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 11. 포켓몬 트레이너 레드 & 관장 이슬이 (레고 미니피규어: 1×1, 높이 6 / halfH=1.2)
  // --------------------------------------------------------------------------
  if (typeId === 'poke_trainer_red' || typeId === 'poke_trainer_misty') {
    const isRed = typeId === 'poke_trainer_red';
    return (
      <group>
        {/* 두 다리 (바닥 -1.20 정확히 밀착!) */}
        {[-0.17, 0.17].map((x, i) => (
          <mesh key={i} position={[x, -0.83, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.26, 0.74, 0.34]} />
            <meshStandardMaterial color={c(isRed ? '#1D4ED8' : '#0284C7')} roughness={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 몸통 */}
        <mesh position={[0, -0.02, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.64, 0.66, 0.36]} />
          <meshStandardMaterial color={c(isRed ? '#E3000B' : '#FFD502')} roughness={0.32} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 레드 하얀 옷깃 / 이슬이 빨간 멜빵 */}
        <mesh position={[0, -0.02, 0.19]}>
          <boxGeometry args={[isRed ? 0.2 : 0.44, 0.58, 0.04]} />
          <meshStandardMaterial color={isRed ? '#FFFFFF' : '#E3000B'} />
        </mesh>
        {/* 양팔 */}
        {[-0.42, 0.42].map((x, i) => (
          <mesh key={i} position={[x, -0.02, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.18, 0.56, 0.22]} />
            <meshStandardMaterial color={c(isRed ? '#E3000B' : '#FDE68A')} />
          </mesh>
        ))}
        {/* 손에 든 몬스터볼 / 슈퍼볼 */}
        <group position={[0.46, -0.24, 0.2]}>
          <mesh>
            <sphereGeometry args={[0.16, 14, 14]} />
            <meshStandardMaterial color={isRed ? '#E3000B' : '#2563EB'} />
          </mesh>
          <mesh position={[0, -0.04, 0]}>
            <cylinderGeometry args={[0.162, 0.162, 0.04, 14]} />
            <meshStandardMaterial color="#18181B" />
          </mesh>
        </group>
        {/* 노란/피부 머리 + 포켓몬 모자 또는 주황 포니테일 */}
        <group position={[0, 0.62, 0]}>
          <mesh castShadow={!isGhost}>
            <cylinderGeometry args={[0.27, 0.27, 0.44, 22]} />
            <meshStandardMaterial color={c(isRed ? '#F5CBA7' : '#FDE68A')} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          {[-0.1, 0.1].map((ex, i) => (
            <mesh key={i} position={[ex, 0.04, 0.27]}>
              <boxGeometry args={[0.07, 0.07, 0.02]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
          ))}
          {isRed ? (
            <>
              {/* 레드 포켓몬 캡 모자 */}
              <mesh position={[0, 0.26, 0]}>
                <cylinderGeometry args={[0.3, 0.3, 0.22, 18]} />
                <meshStandardMaterial color="#E3000B" />
              </mesh>
              <mesh position={[0, 0.24, 0.22]}>
                <boxGeometry args={[0.34, 0.16, 0.12]} />
                <meshStandardMaterial color="#FFFFFF" />
              </mesh>
              <mesh position={[0, 0.18, 0.32]}>
                <boxGeometry args={[0.46, 0.05, 0.26]} />
                <meshStandardMaterial color="#E3000B" />
              </mesh>
            </>
          ) : (
            <>
              {/* 이슬이 주황 머리 & 옆 포니테일 */}
              <mesh position={[0, 0.24, 0]}>
                <cylinderGeometry args={[0.29, 0.29, 0.2, 18]} />
                <meshStandardMaterial color="#EA580C" />
              </mesh>
              <mesh position={[-0.32, 0.16, -0.08]} rotation={[0, 0, 0.4]}>
                <coneGeometry args={[0.14, 0.36, 8]} />
                <meshStandardMaterial color="#EA580C" />
              </mesh>
            </>
          )}
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 12. 열린 몬스터볼 & 번개 에너지 (레고 72152 기믹: 2×2, 높이 4 / halfH=0.8)
  // --------------------------------------------------------------------------
  if (typeId === 'poke_pokeball_open') {
    return (
      <group>
        {/* 검은 원형 스탠드 베이스 (바닥 -0.80 정확히 밀착!) */}
        <mesh position={[0, -0.73, 0]} castShadow={!isGhost} receiveShadow={!isGhost}>
          <cylinderGeometry args={[0.78, 0.84, 0.14, 24]} />
          <meshStandardMaterial color="#18181B" roughness={0.38} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 하단 흰 반구 아랫볼 */}
        <mesh position={[0, -0.18, 0]} castShadow={!isGhost}>
          <sphereGeometry args={[0.68, 22, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshStandardMaterial color={c('#F8FAFC')} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 중앙 검은 띠 + 흰 버튼 */}
        <mesh position={[0, -0.18, 0]}>
          <cylinderGeometry args={[0.7, 0.7, 0.1, 22]} />
          <meshStandardMaterial color="#18181B" />
        </mesh>
        <mesh position={[0, -0.18, 0.69]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.08, 16]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        {/* 뒤로 55도 활짝 열린 빨간 상단 뚜껑 */}
        <group position={[0, -0.1, -0.62]} rotation={[-0.98, 0, 0]}>
          <mesh position={[0, 0, 0.62]} castShadow={!isGhost}>
            <sphereGeometry args={[0.68, 22, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={c('#E3000B')} roughness={0.25} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
        {/* 열린 볼 안에서 뻗어 나오는 투명 하늘/노랑 번개 이펙트! */}
        <mesh position={[0, 0.25, 0.08]} rotation={[0.12, 0, 0.2]}>
          <coneGeometry args={[0.26, 0.92, 6]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.65} transparent opacity={0.78} />
        </mesh>
        <mesh position={[0.16, 0.42, -0.05]} rotation={[-0.2, 0, -0.32]}>
          <boxGeometry args={[0.12, 0.64, 0.12]} />
          <meshStandardMaterial color="#FFD502" emissive="#FACC15" emissiveIntensity={0.75} transparent opacity={0.88} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 13. 전시용 몬스터볼 5종 (몬스터볼 · 마스터볼 · 슈퍼볼 · 하이퍼볼 · 프리미어볼: 2×2, 높이 3 / halfH=0.6)
  // --------------------------------------------------------------------------
  if (
    typeId === 'poke_pokeball' ||
    typeId === 'poke_masterball' ||
    typeId === 'poke_greatball' ||
    typeId === 'poke_ultraball' ||
    typeId === 'poke_premierball'
  ) {
    const isMaster = typeId === 'poke_masterball';
    const isGreat = typeId === 'poke_greatball';
    const isUltra = typeId === 'poke_ultraball';
    const isPremier = typeId === 'poke_premierball';

    const topColor = isMaster
      ? '#7E22CE'
      : isGreat
        ? '#2563EB'
        : isUltra
          ? '#1F2937'
          : isPremier
            ? '#F8FAFC'
            : '#E3000B';
    const bandColor = isPremier ? '#E3000B' : '#18181B';

    return (
      <group>
        {/* 검은 원형 링 받침대 (바닥 -0.60 정확히 밀착!) */}
        <mesh position={[0, -0.54, 0]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.56, 0.64, 0.12, 22]} />
          <meshStandardMaterial color="#18181B" roughness={0.4} />
        </mesh>
        {/* 위쪽 반구 */}
        <mesh position={[0, 0.04, 0]} castShadow={!isGhost}>
          <sphereGeometry args={[0.56, 22, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color={c(topColor)}
            roughness={0.24}
            transparent={transparent}
            opacity={opacity}
          />
        </mesh>
        {/* 아래쪽 흰 반구 */}
        <mesh position={[0, 0.04, 0]} castShadow={!isGhost}>
          <sphereGeometry args={[0.56, 22, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshStandardMaterial color={c('#F8FAFC')} roughness={0.24} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 중앙 띠 + 흰 원형 버튼 */}
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.575, 0.575, 0.11, 22]} />
          <meshStandardMaterial color={c(bandColor)} />
        </mesh>
        <mesh position={[0, 0.04, 0.56]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.08, 16]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>

        {/* 마스터볼 전용 양옆 분홍 혹 2개 + 앞면 M 포인트 */}
        {isMaster && (
          <>
            {[-0.36, 0.36].map((px, i) => (
              <mesh key={i} position={[px, 0.34, 0.14]} castShadow={!isGhost}>
                <sphereGeometry args={[0.16, 12, 12]} />
                <meshStandardMaterial color="#EC4899" roughness={0.28} />
              </mesh>
            ))}
            <mesh position={[0, 0.36, 0.44]}>
              <boxGeometry args={[0.24, 0.14, 0.04]} />
              <meshStandardMaterial color="#FFFFFF" />
            </mesh>
          </>
        )}

        {/* 슈퍼볼 전용 양옆 빨간 돌출 날개 무늬 2개 */}
        {isGreat &&
          [-0.34, 0.34].map((px, i) => (
            <mesh
              key={i}
              position={[px, 0.34, 0.2]}
              rotation={[0.28, i === 0 ? 0.35 : -0.35, i === 0 ? 0.45 : -0.45]}
              castShadow={!isGhost}
            >
              <boxGeometry args={[0.14, 0.34, 0.36]} />
              <meshStandardMaterial color="#E3000B" roughness={0.26} />
            </mesh>
          ))}

        {/* 하이퍼볼 전용 노란 H자 라인 패턴 */}
        {isUltra && (
          <>
            {[-0.24, 0.24].map((px, i) => (
              <mesh key={i} position={[px, 0.35, 0.12]} rotation={[0.2, 0, 0]} castShadow={!isGhost}>
                <boxGeometry args={[0.1, 0.42, 0.54]} />
                <meshStandardMaterial color="#FFD502" roughness={0.25} />
              </mesh>
            ))}
            <mesh position={[0, 0.56, 0.06]}>
              <boxGeometry args={[0.52, 0.08, 0.14]} />
              <meshStandardMaterial color="#FFD502" roughness={0.25} />
            </mesh>
          </>
        )}

        {/* 프리미어볼 전용 중앙 빨간 띠 위 흰색 버튼 테두리 포인트 */}
        {isPremier && (
          <mesh position={[0, 0.04, 0.52]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.21, 0.21, 0.06, 16]} />
            <meshStandardMaterial color="#E3000B" />
          </mesh>
        )}
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 14. 대형 몬스터볼 72154 (레고 72154 2,386피스 대형 구체: 4×4, 높이 6 / halfH=1.2)
  // --------------------------------------------------------------------------
  if (typeId === 'poke_giant_ball') {
    return (
      <group>
        {/* 풀밭 전시 받침대 (바닥 -1.20 정확히 밀착!) */}
        <mesh position={[0, -1.08, 0]} castShadow={!isGhost} receiveShadow={!isGhost}>
          <boxGeometry args={[2.9, 0.24, 2.9]} />
          <meshStandardMaterial color={c('#1B8A3D')} roughness={0.45} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 풀밭 위 검은 거치 링 & 작은 노란 꽃 장식 */}
        <mesh position={[0, -0.9, 0]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.92, 1.04, 0.14, 24]} />
          <meshStandardMaterial color="#18181B" roughness={0.38} />
        </mesh>
        {[
          [-1.12, 1.12],
          [1.12, 1.12],
          [-1.12, -1.12],
        ].map(([fx, fz], i) => (
          <mesh key={i} position={[fx, -0.91, fz]}>
            <cylinderGeometry args={[0.12, 0.12, 0.1, 8]} />
            <meshStandardMaterial color={i === 1 ? '#FF66B2' : '#FFD502'} />
          </mesh>
        ))}

        {/* 거대한 레고 몬스터볼 본체 */}
        <mesh position={[0, 0.08, 0]} castShadow={!isGhost}>
          <sphereGeometry args={[1.12, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={c('#E3000B')} roughness={0.24} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, 0.08, 0]} castShadow={!isGhost}>
          <sphereGeometry args={[1.12, 28, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshStandardMaterial color={c('#F8FAFC')} roughness={0.24} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 두꺼운 중앙 검은 띠 + 이중 입체 흰/검 원형 개폐 버튼 */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[1.15, 1.15, 0.22, 28]} />
          <meshStandardMaterial color="#18181B" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.08, 1.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.36, 0.36, 0.14, 20]} />
          <meshStandardMaterial color="#18181B" />
        </mesh>
        <mesh position={[0, 0.08, 1.16]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.12, 20]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        {/* 상단 레고 스터드 디테일 포인트 */}
        {[
          [-0.22, 0.22],
          [0.22, 0.22],
          [-0.22, -0.22],
          [0.22, -0.22],
        ].map(([sx, sz], i) => (
          <mesh key={i} position={[sx, 1.18, sz]}>
            <cylinderGeometry args={[0.12, 0.12, 0.08, 12]} />
            <meshStandardMaterial color={c('#E3000B')} />
          </mesh>
        ))}
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 15. 오박사 & 피크닉걸 (레고 72154 트레이너 미니피규어: 1×1, 높이 6 / halfH=1.2)
  // --------------------------------------------------------------------------
  if (typeId === 'poke_prof_oak' || typeId === 'poke_picnicker') {
    const isOak = typeId === 'poke_prof_oak';
    return (
      <group>
        {/* 두 다리 (바닥 -1.20 정확히 밀착!) */}
        {[-0.17, 0.17].map((x, i) => (
          <mesh key={i} position={[x, -0.83, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.26, 0.74, 0.34]} />
            <meshStandardMaterial
              color={c(isOak ? '#D6B485' : '#38BDF8')}
              roughness={0.35}
              transparent={transparent}
              opacity={opacity}
            />
          </mesh>
        ))}
        {/* 몸통 (오박사 흰 연구원 가운 / 피크닉걸 연두 상의) */}
        <mesh position={[0, -0.02, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.64, 0.66, 0.36]} />
          <meshStandardMaterial
            color={c(isOak ? '#F8FAFC' : '#22C55E')}
            roughness={0.32}
            transparent={transparent}
            opacity={opacity}
          />
        </mesh>
        {/* 오박사 빨간 셔츠 & 넥타이 / 피크닉걸 노란 스카프 */}
        <mesh position={[0, -0.02, 0.19]}>
          <boxGeometry args={[isOak ? 0.26 : 0.44, 0.56, 0.04]} />
          <meshStandardMaterial color={isOak ? '#DC2626' : '#FFD502'} />
        </mesh>
        {isOak && (
          <mesh position={[0, -0.06, 0.215]}>
            <boxGeometry args={[0.08, 0.38, 0.02]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
        )}
        {/* 양팔 */}
        {[-0.42, 0.42].map((x, i) => (
          <mesh key={i} position={[x, -0.02, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.18, 0.56, 0.22]} />
            <meshStandardMaterial color={c(isOak ? '#F8FAFC' : '#22C55E')} />
          </mesh>
        ))}
        {/* 오른손 몬스터볼 + 오박사 왼손 빨간 포켓몬 도감! */}
        <group position={[0.46, -0.24, 0.2]}>
          <mesh>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshStandardMaterial color="#E3000B" />
          </mesh>
          <mesh position={[0, -0.03, 0]}>
            <cylinderGeometry args={[0.142, 0.142, 0.035, 12]} />
            <meshStandardMaterial color="#18181B" />
          </mesh>
        </group>
        {isOak && (
          <mesh position={[-0.48, -0.2, 0.22]} rotation={[0.3, 0, 0]}>
            <boxGeometry args={[0.14, 0.24, 0.18]} />
            <meshStandardMaterial color="#E3000B" />
          </mesh>
        )}

        {/* 얼굴 & 머리/모자 */}
        <group position={[0, 0.62, 0]}>
          <mesh castShadow={!isGhost}>
            <cylinderGeometry args={[0.27, 0.27, 0.44, 22]} />
            <meshStandardMaterial color={c('#F5CBA7')} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          {[-0.1, 0.1].map((ex, i) => (
            <mesh key={i} position={[ex, 0.04, 0.27]}>
              <boxGeometry args={[0.07, 0.07, 0.02]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
          ))}
          {isOak ? (
            <>
              {/* 오박사 은회색 머리 */}
              <mesh position={[0, 0.24, -0.02]}>
                <cylinderGeometry args={[0.29, 0.29, 0.18, 18]} />
                <meshStandardMaterial color="#94A3B8" />
              </mesh>
              <mesh position={[0, 0.16, -0.22]}>
                <boxGeometry args={[0.54, 0.28, 0.16]} />
                <meshStandardMaterial color="#94A3B8" />
              </mesh>
            </>
          ) : (
            <>
              {/* 피크닉걸 탐험 모자 & 갈색 머리 */}
              <mesh position={[0, 0.2, 0]}>
                <cylinderGeometry args={[0.28, 0.28, 0.14, 18]} />
                <meshStandardMaterial color="#7C4A27" />
              </mesh>
              <mesh position={[0, 0.25, 0]}>
                <cylinderGeometry args={[0.45, 0.45, 0.05, 18]} />
                <meshStandardMaterial color="#FFD502" />
              </mesh>
              <mesh position={[0, 0.36, 0]}>
                <cylinderGeometry args={[0.26, 0.29, 0.18, 16]} />
                <meshStandardMaterial color="#16A34A" />
              </mesh>
            </>
          )}
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 16. 오박사 3볼 연구대 (레고 72154 2층 연구실 테이블: 3×2, 높이 3 / halfH=0.6)
  // --------------------------------------------------------------------------
  if (typeId === 'poke_oak_desk') {
    const wood = c('#92400E');
    const padColors = ['#22C55E', '#E3000B', '#2563EB']; // 이상해씨·파이리·꼬부기 스타터 패드!
    return (
      <group>
        {/* 4개의 나무 테이블 다리 (바닥 -0.60 정확히 밀착!) */}
        {[
          [-1.18, 0.68],
          [1.18, 0.68],
          [-1.18, -0.68],
          [1.18, -0.68],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, -0.32, lz]} castShadow={!isGhost}>
            <boxGeometry args={[0.22, 0.56, 0.22]} />
            <meshStandardMaterial color={wood} roughness={0.45} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 나무 테이블 상판 */}
        <mesh position={[0, -0.02, 0]} castShadow={!isGhost} receiveShadow={!isGhost}>
          <boxGeometry args={[2.72, 0.14, 1.72]} />
          <meshStandardMaterial color={c('#B45309')} roughness={0.4} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 스타터 선택용 미니 몬스터볼 3개 + 속성 패드 */}
        {[-0.78, -0.18, 0.42].map((bx, i) => (
          <group key={i} position={[bx, 0.09, 0.15]}>
            <mesh>
              <cylinderGeometry args={[0.22, 0.24, 0.06, 14]} />
              <meshStandardMaterial color={padColors[i]} />
            </mesh>
            <mesh position={[0, 0.2, 0]} castShadow={!isGhost}>
              <sphereGeometry args={[0.17, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#E3000B" />
            </mesh>
            <mesh position={[0, 0.2, 0]}>
              <sphereGeometry args={[0.17, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
              <meshStandardMaterial color="#FFFFFF" />
            </mesh>
            <mesh position={[0, 0.2, 0]}>
              <cylinderGeometry args={[0.175, 0.175, 0.04, 14]} />
              <meshStandardMaterial color="#18181B" />
            </mesh>
          </group>
        ))}

        {/* 오른쪽 빨간 포켓몬 도감 & 소형 연구 모니터 */}
        <mesh position={[0.96, 0.12, 0.32]} castShadow={!isGhost}>
          <boxGeometry args={[0.32, 0.1, 0.42]} />
          <meshStandardMaterial color="#E3000B" />
        </mesh>
        <group position={[0.96, 0.3, -0.34]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.56, 0.44, 0.14]} />
            <meshStandardMaterial color="#475569" />
          </mesh>
          <mesh position={[0, 0.02, 0.08]}>
            <boxGeometry args={[0.44, 0.3, 0.02]} />
            <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.45} />
          </mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 17. 관동지방 배지 컬렉션 케이스 (레고 40892 프로모션: 3×2, 높이 4 / halfH=0.8)
  //     - 파란 액자형 케이스 + 상하 몬스터볼 잠금 + 8개 관동 체육관 배지 입체 진열!
  // --------------------------------------------------------------------------
  const blueFrame = c('#1D4ED8');
  const badgeColors = [
    '#94A3B8', // 회색(웅이)
    '#38BDF8', // 블루(이슬이)
    '#F59E0B', // 오렌지(마티스)
    '#22C55E', // 무지개(민화)
    '#EC4899', // 핑크(도희)
    '#FACC15', // 골드(초련)
    '#EF4444', // 진홍(강연)
    '#15803D', // 그린(비주기)
  ];

  return (
    <group>
      {/* 파란색 액자 케이스 몸체 (바닥 -0.80 정확히 밀착!) */}
      <mesh position={[0, 0, 0.05]} castShadow={!isGhost} receiveShadow={!isGhost}>
        <boxGeometry args={[2.7, 1.6, 0.36]} />
        <meshStandardMaterial color={blueFrame} roughness={0.28} transparent={transparent} opacity={opacity} />
      </mesh>
      {/* 안쪽 검은 벨벳 전시 배경판 */}
      <mesh position={[0, 0, 0.18]}>
        <boxGeometry args={[2.38, 1.28, 0.14]} />
        <meshStandardMaterial color="#18181B" roughness={0.65} />
      </mesh>
      {/* 상단 & 하단 중앙 몬스터볼 잠금 장식 */}
      <mesh position={[0, 0.68, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.08, 16]} />
        <meshStandardMaterial color="#E3000B" />
      </mesh>
      <mesh position={[0, -0.68, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.08, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      {/* 2줄 × 4칸 = 관동지방 8개 체육관 배지! */}
      {badgeColors.map((col, idx) => {
        const colIdx = idx % 4;
        const rowIdx = Math.floor(idx / 4);
        const bx = -0.82 + colIdx * 0.55;
        const by = rowIdx === 0 ? 0.28 : -0.26;
        return (
          <mesh key={idx} position={[bx, by, 0.28]} rotation={[Math.PI / 2, 0, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.16, 0.16, 0.08, idx % 2 === 0 ? 6 : 8]} />
            <meshStandardMaterial color={col} metalness={0.55} roughness={0.2} emissive={col} emissiveIntensity={0.22} />
          </mesh>
        );
      })}
      {/* 뒷면 접이식 전시 스탠드 (바닥 -0.80 밀착) */}
      <mesh position={[0, -0.14, -0.34]} rotation={[-0.36, 0, 0]} castShadow={!isGhost}>
        <boxGeometry args={[1.2, 1.38, 0.14]} />
        <meshStandardMaterial color="#1E40AF" roughness={0.35} />
      </mesh>
    </group>
  );
};
