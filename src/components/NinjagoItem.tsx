import React from 'react';

interface NinjagoItemProps {
  typeId: string;
  isGhost?: boolean;
  isEraseHover?: boolean;
}

/**
 * 레고 닌자고 (LEGO Ninjago) 12종 전용 3D 컴포넌트
 * 6대 원소 닌자(로이드·카이·제이·쟌·콜·니야), 황금 삿갓 마스터 우, 4팔 가마돈,
 * 황금 에너지 드래곤, 카이 파이어 메카 로봇, 스핀짓주 팽이, 수도원 붉은 대문!
 */
export const NinjagoItem: React.FC<NinjagoItemProps> = ({
  typeId,
  isGhost = false,
  isEraseHover = false,
}) => {
  const transparent = isGhost || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : 1;
  const c = (hex: string) => (isEraseHover ? '#FF3B30' : hex);

  // --------------------------------------------------------------------------
  // 1. 황금 에너지 드래곤 (3×5, 높이 5)
  // --------------------------------------------------------------------------
  if (typeId === 'nin_dragon') {
    return (
      <group>
        {/* 4개의 드래곤 다리 */}
        {[[-0.55, 0.75], [0.55, 0.75], [-0.55, -0.75], [0.55, -0.75]].map(([x, z], i) => (
          <mesh key={i} position={[x, -0.58, z]} castShadow={!isGhost}>
            <boxGeometry args={[0.38, 0.78, 0.42]} />
            <meshStandardMaterial color={c('#FACC15')} metalness={0.55} roughness={0.25} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 황금 & 초록 드래곤 몸통 */}
        <mesh position={[0, -0.05, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.05, 0.68, 2.2]} />
          <meshStandardMaterial color={c('#16A34A')} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 크게 펼친 양쪽 황금 날개! */}
        <mesh position={[-1.08, 0.36, 0.1]} rotation={[0, 0, 0.35]} castShadow={!isGhost}>
          <boxGeometry args={[1.35, 0.12, 1.35]} />
          <meshStandardMaterial color="#FACC15" metalness={0.6} roughness={0.22} />
        </mesh>
        <mesh position={[1.08, 0.36, 0.1]} rotation={[0, 0, -0.35]} castShadow={!isGhost}>
          <boxGeometry args={[1.35, 0.12, 1.35]} />
          <meshStandardMaterial color="#FACC15" metalness={0.6} roughness={0.22} />
        </mesh>
        {/* 긴 꼬리 + 꼬리 칼날 */}
        <mesh position={[0, -0.08, -1.65]} rotation={[0.15, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.42, 0.34, 1.45]} />
          <meshStandardMaterial color="#16A34A" />
        </mesh>
        <mesh position={[0, 0.05, -2.35]}><coneGeometry args={[0.22, 0.48, 4]} /><meshStandardMaterial color="#FACC15" metalness={0.6} /></mesh>
        {/* 목 & 뿔 달린 드래곤 머리! */}
        <mesh position={[0, 0.38, 1.25]} rotation={[0.35, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.56, 0.72, 0.56]} />
          <meshStandardMaterial color="#16A34A" />
        </mesh>
        <group position={[0, 0.68, 1.78]}>
          <mesh castShadow={!isGhost}><boxGeometry args={[0.72, 0.56, 0.92]} /><meshStandardMaterial color="#FACC15" metalness={0.55} roughness={0.22} /></mesh>
          {/* 빛나는 초록 용의 눈 */}
          <mesh position={[-0.24, 0.08, 0.47]}><boxGeometry args={[0.14, 0.12, 0.03]} /><meshStandardMaterial color="#4ADE80" emissive="#4ADE80" emissiveIntensity={0.85} /></mesh>
          <mesh position={[0.24, 0.08, 0.47]}><boxGeometry args={[0.14, 0.12, 0.03]} /><meshStandardMaterial color="#4ADE80" emissive="#4ADE80" emissiveIntensity={0.85} /></mesh>
          {/* 뒤로 뻗은 용 뿔 2개 */}
          <mesh position={[-0.24, 0.36, -0.25]} rotation={[-0.6, 0, 0.2]}><coneGeometry args={[0.09, 0.48, 8]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
          <mesh position={[0.24, 0.36, -0.25]} rotation={[-0.6, 0, -0.2]}><coneGeometry args={[0.09, 0.48, 8]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 2. 카이의 파이어 메카 로봇 (2×2, 높이 8)
  // --------------------------------------------------------------------------
  if (typeId === 'nin_mech') {
    return (
      <group>
        {/* 굵은 빨강/황금 메카 다리 */}
        {[-0.42, 0.42].map((x, i) => (
          <mesh key={i} position={[x, -0.95, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.48, 1.25, 0.68]} />
            <meshStandardMaterial color={c('#DC2626')} roughness={0.25} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 메카 상체 + 조종석 */}
        <mesh position={[0, 0.2, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.38, 1.15, 0.92]} />
          <meshStandardMaterial color={c('#E52521')} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, 0.26, 0.48]}><boxGeometry args={[0.72, 0.56, 0.08]} /><meshStandardMaterial color="#FACC15" metalness={0.65} /></mesh>
        {/* 등 뒤 닌자 깃발 2개 */}
        {[-0.45, 0.45].map((x, i) => (
          <mesh key={i} position={[x, 1.15, -0.36]} rotation={[0, 0, i === 0 ? 0.15 : -0.15]} castShadow={!isGhost}>
            <boxGeometry args={[0.32, 0.85, 0.06]} />
            <meshStandardMaterial color="#FACC15" />
          </mesh>
        ))}
        {/* 양팔 + 오른손 거대 불꽃 검! */}
        <mesh position={[-0.86, 0.15, 0]} castShadow={!isGhost}><boxGeometry args={[0.34, 1.05, 0.42]} /><meshStandardMaterial color="#18181B" /></mesh>
        <mesh position={[0.86, 0.15, 0]} castShadow={!isGhost}><boxGeometry args={[0.34, 1.05, 0.42]} /><meshStandardMaterial color="#18181B" /></mesh>
        <mesh position={[0.92, 0.35, 0.68]} rotation={[Math.PI / 3, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.14, 1.45, 0.08]} />
          <meshStandardMaterial color="#F97316" emissive="#EF4444" emissiveIntensity={0.6} />
        </mesh>
        {/* 사무라이 메카 머리 + 황금 뿔 */}
        <mesh position={[0, 1.05, 0]} castShadow={!isGhost}><boxGeometry args={[0.68, 0.54, 0.64]} /><meshStandardMaterial color="#DC2626" /></mesh>
        <mesh position={[0, 1.38, 0.28]}><boxGeometry args={[0.72, 0.14, 0.08]} /><meshStandardMaterial color="#FACC15" metalness={0.75} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 3. 스핀짓주 토네이도 팽이 (2×2, 높이 3)
  // --------------------------------------------------------------------------
  if (typeId === 'nin_spinner') {
    return (
      <group>
        <mesh position={[0, -0.45, 0]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.42, 0.14, 0.28, 18]} />
          <meshStandardMaterial color="#FACC15" metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.05, 0]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.88, 0.42, 0.72, 20]} />
          <meshStandardMaterial color={c('#22C55E')} emissive="#4ADE80" emissiveIntensity={0.45} transparent opacity={0.76} />
        </mesh>
        <mesh position={[0, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.86, 0.08, 10, 20]} />
          <meshStandardMaterial color="#FACC15" metalness={0.75} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 4. 닌자고 수도원 붉은 대문 (4×1, 높이 6)
  // --------------------------------------------------------------------------
  if (typeId === 'nin_dojo_gate') {
    return (
      <group>
        {/* 붉은 기둥 2개 */}
        {[-1.45, 1.45].map((x, i) => (
          <mesh key={i} position={[x, -0.15, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.24, 0.28, 2.05, 16]} />
            <meshStandardMaterial color={c('#B91C1C')} roughness={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 가로 붉은 보 */}
        <mesh position={[0, 0.62, 0]} castShadow={!isGhost}>
          <boxGeometry args={[3.55, 0.24, 0.36]} />
          <meshStandardMaterial color={c('#DC2626')} />
        </mesh>
        {/* 웅장한 검정/황금 동양식 기와 지붕! */}
        <mesh position={[0, 0.96, 0]} castShadow={!isGhost}>
          <boxGeometry args={[3.95, 0.28, 0.88]} />
          <meshStandardMaterial color="#18181B" />
        </mesh>
        <mesh position={[0, 1.12, 0]}><boxGeometry args={[3.6, 0.1, 0.34]} /><meshStandardMaterial color="#FACC15" metalness={0.7} /></mesh>
        {/* 중앙 황금 용 문양 현판 */}
        <mesh position={[0, 0.62, 0.2]}><boxGeometry args={[0.68, 0.42, 0.06]} /><meshStandardMaterial color="#FACC15" metalness={0.7} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 5. 닌자고 미니피규어 8종 (6대 원소 닌자 + 마스터 우 + 4팔 가마돈!)
  // --------------------------------------------------------------------------
  const ninja = (() => {
    switch (typeId) {
      case 'nin_lloyd':
        return { main: '#16A34A', accent: '#FACC15', skin: '#FFD54F', weapon: 'gold_sword' };
      case 'nin_kai':
        return { main: '#E52521', accent: '#FACC15', skin: '#FFD54F', weapon: 'fire_swords' };
      case 'nin_jay':
        return { main: '#2563EB', accent: '#FACC15', skin: '#FFD54F', weapon: 'nunchucks' };
      case 'nin_zane':
        return { main: '#F8FAFC', accent: '#38BDF8', skin: '#CBD5E1', weapon: 'shuriken' };
      case 'nin_cole':
        return { main: '#18181B', accent: '#F97316', skin: '#FFD54F', weapon: 'scythe' };
      case 'nin_nya':
        return { main: '#0284C7', accent: '#DC2626', skin: '#FFD54F', weapon: 'spear' };
      case 'nin_wu':
        return { main: '#F8FAFC', accent: '#FACC15', skin: '#FFD54F', weapon: 'staff' };
      case 'nin_garmadon':
      default:
        return { main: '#18181B', accent: '#7C3AED', skin: '#18181B', weapon: 'dark_swords' };
    }
  })();

  const isWu = typeId === 'nin_wu';
  const isGarmadon = typeId === 'nin_garmadon';

  return (
    <group>
      {/* 두 다리 */}
      {[-0.17, 0.17].map((x, i) => (
        <mesh key={i} position={[x, -0.82, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.26, 0.72, 0.34]} />
          <meshStandardMaterial color={c(ninja.main)} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
      ))}
      <mesh position={[0, -0.4, 0]}>
        <boxGeometry args={[0.62, 0.14, 0.34]} />
        <meshStandardMaterial color={c(ninja.accent)} />
      </mesh>

      {/* 상체 도복 */}
      <mesh position={[0, -0.02, 0]} castShadow={!isGhost}>
        <boxGeometry args={[0.64, 0.66, 0.36]} />
        <meshStandardMaterial color={c(ninja.main)} roughness={0.28} transparent={transparent} opacity={opacity} />
      </mesh>
      {/* 가슴 대각선 닌자 띠 */}
      <mesh position={[0, 0, 0.19]} rotation={[0, 0, 0.65]}>
        <boxGeometry args={[0.14, 0.65, 0.03]} />
        <meshStandardMaterial color={c(ninja.accent)} />
      </mesh>

      {/* 양팔 (가마돈은 4개의 팔!!) */}
      {[-0.42, 0.42].map((x, i) => (
        <group key={i} position={[x, -0.02, 0]}>
          <mesh castShadow={!isGhost}><boxGeometry args={[0.18, 0.54, 0.22]} /><meshStandardMaterial color={c(ninja.main)} /></mesh>
          <mesh position={[0, -0.32, 0.04]}><cylinderGeometry args={[0.09, 0.09, 0.14, 14]} /><meshStandardMaterial color={isGarmadon ? '#18181B' : '#1E293B'} /></mesh>
        </group>
      ))}
      {isGarmadon && [-0.46, 0.46].map((x, i) => (
        <group key={`extra_${i}`} position={[x, 0.22, 0.08]} rotation={[-0.6, 0, i === 0 ? 0.3 : -0.3]}>
          <mesh castShadow={!isGhost}><boxGeometry args={[0.16, 0.48, 0.2]} /><meshStandardMaterial color="#18181B" /></mesh>
        </group>
      ))}

      {/* 원소 무기! */}
      {(ninja.weapon === 'gold_sword' || ninja.weapon === 'fire_swords' || ninja.weapon === 'dark_swords') && (
        <group position={[0.48, -0.18, 0.32]} rotation={[Math.PI / 4, 0, 0]}>
          <mesh position={[0, 0.3, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.09, 0.72, 0.05]} />
            <meshStandardMaterial color={ninja.weapon === 'dark_swords' ? '#7C3AED' : '#FACC15'} metalness={0.75} roughness={0.2} />
          </mesh>
        </group>
      )}
      {(ninja.weapon === 'fire_swords' || ninja.weapon === 'dark_swords') && (
        <group position={[-0.48, -0.18, 0.32]} rotation={[Math.PI / 4, 0, 0]}>
          <mesh position={[0, 0.3, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.09, 0.72, 0.05]} />
            <meshStandardMaterial color={ninja.weapon === 'dark_swords' ? '#7C3AED' : '#F97316'} metalness={0.7} />
          </mesh>
        </group>
      )}
      {(ninja.weapon === 'spear' || ninja.weapon === 'staff' || ninja.weapon === 'scythe') && (
        <group position={[0.48, 0.05, 0.26]}>
          <mesh><cylinderGeometry args={[0.04, 0.04, 1.35, 10]} /><meshStandardMaterial color={ninja.weapon === 'staff' ? '#78350F' : '#FACC15'} /></mesh>
          {ninja.weapon === 'spear' && <mesh position={[0, 0.72, 0]}><coneGeometry args={[0.1, 0.26, 6]} /><meshStandardMaterial color="#38BDF8" /></mesh>}
          {ninja.weapon === 'scythe' && <mesh position={[-0.2, 0.65, 0]} rotation={[0, 0, 0.5]}><boxGeometry args={[0.45, 0.12, 0.06]} /><meshStandardMaterial color="#FACC15" metalness={0.75} /></mesh>}
        </group>
      )}
      {ninja.weapon === 'shuriken' && (
        <mesh position={[0.48, -0.22, 0.3]}><octahedronGeometry args={[0.18, 0]} /><meshStandardMaterial color="#E2E8F0" metalness={0.8} /></mesh>
      )}
      {ninja.weapon === 'nunchucks' && (
        <mesh position={[0.48, -0.2, 0.3]} rotation={[0, 0, 0.4]}><cylinderGeometry args={[0.05, 0.05, 0.48, 10]} /><meshStandardMaterial color="#FACC15" metalness={0.75} /></mesh>
      )}

      {/* 머리 & 닌자 두건 / 마스터 우 황금 삿갓 / 가마돈 뿔 투구! */}
      <group position={[0, 0.62, 0]}>
        <mesh castShadow={!isGhost}>
          <cylinderGeometry args={[0.27, 0.27, 0.44, 22]} />
          <meshStandardMaterial color={c(ninja.skin)} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 눈 */}
        <mesh position={[-0.1, 0.05, 0.27]}><boxGeometry args={[0.09, 0.05, 0.02]} /><meshStandardMaterial color={isGarmadon ? '#EF4444' : '#111827'} emissive={isGarmadon ? '#EF4444' : '#000000'} emissiveIntensity={0.8} /></mesh>
        <mesh position={[0.1, 0.05, 0.27]}><boxGeometry args={[0.09, 0.05, 0.02]} /><meshStandardMaterial color={isGarmadon ? '#EF4444' : '#111827'} emissive={isGarmadon ? '#EF4444' : '#000000'} emissiveIntensity={0.8} /></mesh>

        {/* 6대 닌자 두건 마스크 (눈 부분만 보이고 위아래 감쌈!) */}
        {!isWu && !isGarmadon && (
          <>
            <mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.3, 0.3, 0.2, 18]} /><meshStandardMaterial color={c(ninja.main)} /></mesh>
            <mesh position={[0, -0.14, 0]}><cylinderGeometry args={[0.295, 0.295, 0.2, 18]} /><meshStandardMaterial color={c(ninja.main)} /></mesh>
            <mesh position={[0, 0.18, 0.28]}><boxGeometry args={[0.36, 0.08, 0.06]} /><meshStandardMaterial color={c(ninja.accent)} /></mesh>
          </>
        )}

        {/* 마스터 우: 하얀 긴 수염 + 커다란 황금 원뿔 삿갓! */}
        {isWu && (
          <>
            <mesh position={[0, -0.26, 0.22]}><coneGeometry args={[0.2, 0.46, 8]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
            <mesh position={[0, 0.3, 0]} castShadow={!isGhost}>
              <coneGeometry args={[0.56, 0.32, 22]} />
              <meshStandardMaterial color="#EAB308" roughness={0.35} />
            </mesh>
          </>
        )}

        {/* 가마돈: 뿔 달린 검정 사무라이 투구! */}
        {isGarmadon && (
          <group position={[0, 0.22, 0]}>
            <mesh><cylinderGeometry args={[0.32, 0.34, 0.26, 16]} /><meshStandardMaterial color="#18181B" /></mesh>
            <mesh position={[-0.22, 0.2, 0.12]} rotation={[0, 0, 0.45]}><coneGeometry args={[0.07, 0.36, 8]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
            <mesh position={[0.22, 0.2, 0.12]} rotation={[0, 0, -0.45]}><coneGeometry args={[0.07, 0.36, 8]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
          </group>
        )}
      </group>
    </group>
  );
};
