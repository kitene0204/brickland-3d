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
  // 2-2. 🐉 변신 균형 드래곤 가르도즈 (71882: 4×5, 높이 6 / worldHeight=2.4, halfH=1.2)
  // 빛(황금·불꽃)과 어둠(검정·보라) 두 얼굴을 모두 지닌 균형의 족장 드래곤!
  // --------------------------------------------------------------------------
  if (typeId === 'nin_gardoz') {
    const goldMat = c('#FACC15');
    const flameMat = c('#EA580C');
    const darkMat = c('#18181B');
    const purpleMat = c('#7C3AED');
    const tealMat = c('#06B6D4');

    return (
      <group>
        {/* 네 다리 발바닥 (-1.2에 정확히 밀착!) */}
        {[
          [-0.48, 0.45, goldMat],
          [0.48, 0.45, goldMat],
          [-0.5, -0.55, darkMat],
          [0.5, -0.55, darkMat],
        ].map(([lx, lz, col], i) => (
          <group key={i} position={[lx as number, -0.84, lz as number]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.32, 0.72, 0.36]} />
              <meshStandardMaterial color={col as string} metalness={0.45} roughness={0.3} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.31, 0.14]} castShadow={!isGhost}>
              <boxGeometry args={[0.36, 0.1, 0.24]} />
              <meshStandardMaterial color={goldMat} metalness={0.7} roughness={0.22} transparent={transparent} opacity={opacity} />
            </mesh>
          </group>
        ))}

        {/* 빛(상부 황금·불꽃) & 어둠(하부 검정·보라) 투톤 몸통 */}
        <mesh position={[0, -0.34, -0.05]} castShadow={!isGhost}>
          <boxGeometry args={[0.92, 0.36, 1.72]} />
          <meshStandardMaterial color={darkMat} roughness={0.38} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.02, -0.05]} castShadow={!isGhost}>
          <boxGeometry args={[0.98, 0.38, 1.76]} />
          <meshStandardMaterial color={goldMat} metalness={0.65} roughness={0.24} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 등 위 황금·보라 균형 척추 돌기 */}
        {[-0.65, -0.32, 0, 0.32, 0.62].map((sz, i) => (
          <mesh key={i} position={[0, 0.28, sz]} castShadow={!isGhost}>
            <coneGeometry args={[0.14, 0.26, 4]} />
            <meshStandardMaterial color={i % 2 === 0 ? flameMat : purpleMat} emissive={i % 2 === 0 ? '#F97316' : '#7C3AED'} emissiveIntensity={0.4} />
          </mesh>
        ))}

        {/* 빛의 날개 (왼쪽: 황금·불꽃) & 어둠의 날개 (오른쪽: 검정·청록·보라) */}
        <group position={[-0.48, 0.18, 0.25]} rotation={[0, 0, -0.22]}>
          <mesh position={[-0.68, 0.12, 0.2]} castShadow={!isGhost}>
            <boxGeometry args={[1.35, 0.12, 0.14]} />
            <meshStandardMaterial color={goldMat} metalness={0.75} roughness={0.2} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[-0.7, 0.08, -0.26]} castShadow={!isGhost}>
            <boxGeometry args={[1.32, 0.06, 0.96]} />
            <meshStandardMaterial color={flameMat} emissive="#F59E0B" emissiveIntensity={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[-1.5, 0.22, -0.18]} rotation={[0, -0.15, 0.22]} castShadow={!isGhost}>
            <boxGeometry args={[0.92, 0.06, 0.82]} />
            <meshStandardMaterial color={goldMat} metalness={0.7} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>

        <group position={[0.48, 0.18, 0.25]} rotation={[0, 0, 0.22]}>
          <mesh position={[0.68, 0.12, 0.2]} castShadow={!isGhost}>
            <boxGeometry args={[1.35, 0.12, 0.14]} />
            <meshStandardMaterial color={tealMat} metalness={0.5} roughness={0.28} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0.7, 0.08, -0.26]} castShadow={!isGhost}>
            <boxGeometry args={[1.32, 0.06, 0.96]} />
            <meshStandardMaterial color={darkMat} roughness={0.45} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[1.5, 0.22, -0.18]} rotation={[0, 0.15, -0.22]} castShadow={!isGhost}>
            <boxGeometry args={[0.92, 0.06, 0.82]} />
            <meshStandardMaterial color={purpleMat} emissive={purpleMat} emissiveIntensity={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>

        {/* 목 & 뿔 달린 빛·어둠 균형 드래곤 머리 */}
        <mesh position={[0, 0.22, 1.05]} rotation={[0.45, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.52, 0.68, 0.5]} />
          <meshStandardMaterial color={goldMat} metalness={0.65} transparent={transparent} opacity={opacity} />
        </mesh>
        <group position={[0, 0.56, 1.68]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.7, 0.52, 0.88]} />
            <meshStandardMaterial color={goldMat} metalness={0.65} roughness={0.22} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, -0.2, 0.25]} castShadow={!isGhost}>
            <boxGeometry args={[0.54, 0.16, 0.55]} />
            <meshStandardMaterial color={darkMat} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 왼쪽 빛의 황금 눈 / 오른쪽 어둠의 보라 눈 */}
          <mesh position={[-0.22, 0.08, 0.45]}><boxGeometry args={[0.16, 0.1, 0.03]} /><meshStandardMaterial color="#FEF08A" emissive="#FACC15" emissiveIntensity={0.95} /></mesh>
          <mesh position={[0.22, 0.08, 0.45]}><boxGeometry args={[0.16, 0.1, 0.03]} /><meshStandardMaterial color="#E879F9" emissive="#A855F7" emissiveIntensity={0.95} /></mesh>
          {/* 거대한 뒤로 뻗은 뿔 2쌍 */}
          <mesh position={[-0.24, 0.36, -0.22]} rotation={[-0.55, 0, 0.22]}><coneGeometry args={[0.1, 0.54, 6]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          <mesh position={[0.24, 0.36, -0.22]} rotation={[-0.55, 0, -0.22]}><coneGeometry args={[0.1, 0.54, 6]} /><meshStandardMaterial color={purpleMat} /></mesh>
        </group>

        {/* 긴 꼬리 + 갈라진 균형 칼날 */}
        <mesh position={[0, -0.14, -1.25]} rotation={[0.12, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.42, 0.34, 1.1]} />
          <meshStandardMaterial color={darkMat} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[-0.1, -0.02, -2.0]} rotation={[-Math.PI / 2, 0, 0]}><coneGeometry args={[0.15, 0.52, 4]} /><meshStandardMaterial color={goldMat} metalness={0.75} /></mesh>
        <mesh position={[0.1, -0.02, -2.0]} rotation={[-Math.PI / 2, 0, 0]}><coneGeometry args={[0.15, 0.52, 4]} /><meshStandardMaterial color={purpleMat} emissive={purpleMat} emissiveIntensity={0.45} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 2-3. 😈 타이탄급 오니 데몬 로봇 (71887: 2×2, 높이 8 / worldHeight=3.2, halfH=1.6)
  // 검정·보라·황금 사무라이 갑옷 + 보라 망토 + 오니 뿔 투구 + 쌍검!
  // --------------------------------------------------------------------------
  if (typeId === 'nin_oni_mech') {
    const blackMat = c('#18181B');
    const purpleMat = c('#7C3AED');
    const goldMat = c('#FACC15');
    return (
      <group>
        {/* 굵은 검정·보라 메카 다리 (발바닥 -1.6 정확히 밀착!) */}
        {[-0.44, 0.44].map((x, i) => (
          <group key={i} position={[x, -0.98, 0]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.48, 1.24, 0.64]} />
              <meshStandardMaterial color={blackMat} roughness={0.32} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, 0.12, 0.34]}>
              <boxGeometry args={[0.34, 0.32, 0.06]} />
              <meshStandardMaterial color={goldMat} metalness={0.75} />
            </mesh>
            <mesh position={[0, -0.52, 0.1]}>
              <boxGeometry args={[0.52, 0.2, 0.78]} />
              <meshStandardMaterial color={purpleMat} roughness={0.35} />
            </mesh>
          </group>
        ))}

        {/* 오니 흉갑 상체 + 보라 에너지 코어 */}
        <mesh position={[0, 0.22, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.38, 1.18, 0.92]} />
          <meshStandardMaterial color={blackMat} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, 0.28, 0.48]}>
          <boxGeometry args={[0.78, 0.62, 0.08]} />
          <meshStandardMaterial color={goldMat} metalness={0.78} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.28, 0.53]}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color="#E879F9" emissive="#A855F7" emissiveIntensity={0.9} />
        </mesh>

        {/* 등 뒤 펄럭이는 보라색 망토 & 황금 오니 깃발 2개 */}
        <mesh position={[0, -0.05, -0.52]} rotation={[0.14, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.15, 1.95, 0.08]} />
          <meshStandardMaterial color={purpleMat} roughness={0.5} transparent={transparent} opacity={opacity} />
        </mesh>
        {[-0.48, 0.48].map((x, i) => (
          <mesh key={i} position={[x, 1.18, -0.42]} rotation={[0, 0, i === 0 ? 0.16 : -0.16]} castShadow={!isGhost}>
            <boxGeometry args={[0.28, 0.85, 0.06]} />
            <meshStandardMaterial color={goldMat} metalness={0.65} />
          </mesh>
        ))}

        {/* 양팔 + 오른손·왼손 거대 오니 쌍검! */}
        <mesh position={[-0.86, 0.18, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.36, 1.06, 0.44]} />
          <meshStandardMaterial color={blackMat} />
        </mesh>
        <mesh position={[0.86, 0.18, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.36, 1.06, 0.44]} />
          <meshStandardMaterial color={blackMat} />
        </mesh>
        {[-0.92, 0.92].map((sx, i) => (
          <mesh key={i} position={[sx, 0.36, 0.68]} rotation={[Math.PI / 3, 0, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.13, 1.48, 0.08]} />
            <meshStandardMaterial color="#C084FC" emissive="#9333EA" emissiveIntensity={0.75} />
          </mesh>
        ))}

        {/* 오니 데몬 투구 + 빛나는 붉은 눈 + 거대한 굽은 황금 뿔 2개 */}
        <group position={[0, 1.08, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.7, 0.56, 0.66]} />
            <meshStandardMaterial color={blackMat} roughness={0.3} />
          </mesh>
          <mesh position={[-0.16, 0.04, 0.34]}><boxGeometry args={[0.15, 0.08, 0.03]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.95} /></mesh>
          <mesh position={[0.16, 0.04, 0.34]}><boxGeometry args={[0.15, 0.08, 0.03]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.95} /></mesh>
          {/* V자 황금 오니 뿔 */}
          <mesh position={[-0.26, 0.4, 0.2]} rotation={[0, 0, 0.45]}><coneGeometry args={[0.09, 0.46, 6]} /><meshStandardMaterial color={goldMat} metalness={0.8} /></mesh>
          <mesh position={[0.26, 0.4, 0.2]} rotation={[0, 0, -0.45]}><coneGeometry args={[0.09, 0.46, 6]} /><meshStandardMaterial color={goldMat} metalness={0.8} /></mesh>
        </group>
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
  // 5. 닌자고 미니피규어 16종 (기존 8종 + 2027 드래곤 퓨리·레전드 신규 8종!)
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
      case 'nin_arin':
        return { main: '#F97316', accent: '#FACC15', skin: '#FFD54F', weapon: 'gold_sword' };
      case 'nin_sora':
        return { main: '#EC4899', accent: '#38BDF8', skin: '#FFD54F', weapon: 'gold_sword' };
      case 'nin_ras':
        return { main: '#18181B', accent: '#FACC15', skin: '#27272A', weapon: 'scythe' };
      case 'nin_evil_kai':
        return { main: '#18181B', accent: '#DC2626', skin: '#991B1B', weapon: 'dark_swords' };
      case 'nin_evil_zane':
        return { main: '#1E293B', accent: '#06B6D4', skin: '#0E7490', weapon: 'shuriken' };
      case 'nin_evil_cole':
        return { main: '#18181B', accent: '#7C3AED', skin: '#27272A', weapon: 'scythe' };
      case 'nin_future_zane':
        return { main: '#E2E8F0', accent: '#06B6D4', skin: '#CBD5E1', weapon: 'staff' };
      case 'nin_imperator':
        return { main: '#18181B', accent: '#7C3AED', skin: '#312E81', weapon: 'dark_swords' };
      case 'nin_garmadon':
      default:
        return { main: '#18181B', accent: '#7C3AED', skin: '#18181B', weapon: 'dark_swords' };
    }
  })();

  const isWu = typeId === 'nin_wu';
  const isFutureZane = typeId === 'nin_future_zane';
  const isGarmadon = typeId === 'nin_garmadon';
  const isEvil =
    typeId === 'nin_evil_kai' ||
    typeId === 'nin_evil_zane' ||
    typeId === 'nin_evil_cole' ||
    typeId === 'nin_imperator';
  const isImperator = typeId === 'nin_imperator';
  const hasAnimalEars = typeId === 'nin_arin' || typeId === 'nin_sora' || typeId === 'nin_ras';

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
      <mesh position={[0, 0, 0.19]} rotation={[0, 0, isEvil ? -0.65 : 0.65]}>
        <boxGeometry args={[0.14, 0.65, 0.03]} />
        <meshStandardMaterial color={c(ninja.accent)} />
      </mesh>

      {/* 도깨비 임페라토르 어깨 보라색 망토 & 라스·임페라토르 견장! */}
      {isImperator && (
        <mesh position={[0, -0.1, -0.22]} rotation={[0.15, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.62, 0.78, 0.06]} />
          <meshStandardMaterial color="#7C3AED" roughness={0.5} transparent={transparent} opacity={opacity} />
        </mesh>
      )}
      {(typeId === 'nin_ras' || isEvil) && (
        <mesh position={[0, 0.28, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.88, 0.12, 0.42]} />
          <meshStandardMaterial color={c(ninja.accent)} metalness={0.55} roughness={0.25} />
        </mesh>
      )}

      {/* 양팔 (가마돈은 4개의 팔!!) */}
      {[-0.42, 0.42].map((x, i) => (
        <group key={i} position={[x, -0.02, 0]}>
          <mesh castShadow={!isGhost}><boxGeometry args={[0.18, 0.54, 0.22]} /><meshStandardMaterial color={c(ninja.main)} /></mesh>
          <mesh position={[0, -0.32, 0.04]}><cylinderGeometry args={[0.09, 0.09, 0.14, 14]} /><meshStandardMaterial color={isGarmadon || isEvil ? '#18181B' : '#1E293B'} /></mesh>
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
          <mesh><cylinderGeometry args={[0.04, 0.04, 1.35, 10]} /><meshStandardMaterial color={ninja.weapon === 'staff' ? (isFutureZane ? '#94A3B8' : '#78350F') : '#FACC15'} /></mesh>
          {ninja.weapon === 'spear' && <mesh position={[0, 0.72, 0]}><coneGeometry args={[0.1, 0.26, 6]} /><meshStandardMaterial color="#38BDF8" /></mesh>}
          {ninja.weapon === 'scythe' && <mesh position={[-0.2, 0.65, 0]} rotation={[0, 0, 0.5]}><boxGeometry args={[0.45, 0.12, 0.06]} /><meshStandardMaterial color={isEvil ? '#7C3AED' : '#FACC15'} metalness={0.75} /></mesh>}
        </group>
      )}
      {ninja.weapon === 'shuriken' && (
        <mesh position={[0.48, -0.22, 0.3]}><octahedronGeometry args={[0.18, 0]} /><meshStandardMaterial color={isEvil ? '#06B6D4' : '#E2E8F0'} metalness={0.8} /></mesh>
      )}
      {ninja.weapon === 'nunchucks' && (
        <mesh position={[0.48, -0.2, 0.3]} rotation={[0, 0, 0.4]}><cylinderGeometry args={[0.05, 0.05, 0.48, 10]} /><meshStandardMaterial color="#FACC15" metalness={0.75} /></mesh>
      )}

      {/* 머리 & 닌자 두건 / 미래 마스터 쟌 은빛 삿갓 / 사악한 닌자 뿔 투구 / 아린·소라·라스 귀! */}
      <group position={[0, 0.62, 0]}>
        <mesh castShadow={!isGhost}>
          <cylinderGeometry args={[0.27, 0.27, 0.44, 22]} />
          <meshStandardMaterial color={c(ninja.skin)} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 눈 (사악한 닌자·가마돈·임페라토르는 빛나는 악당 눈!) */}
        <mesh position={[-0.1, 0.05, 0.27]}><boxGeometry args={[0.09, 0.05, 0.02]} /><meshStandardMaterial color={isGarmadon ? '#EF4444' : isEvil ? '#E879F9' : typeId === 'nin_ras' ? '#FACC15' : '#111827'} emissive={isGarmadon ? '#EF4444' : isEvil ? '#A855F7' : '#000000'} emissiveIntensity={0.85} /></mesh>
        <mesh position={[0.1, 0.05, 0.27]}><boxGeometry args={[0.09, 0.05, 0.02]} /><meshStandardMaterial color={isGarmadon ? '#EF4444' : isEvil ? '#E879F9' : typeId === 'nin_ras' ? '#FACC15' : '#111827'} emissive={isGarmadon ? '#EF4444' : isEvil ? '#A855F7' : '#000000'} emissiveIntensity={0.85} /></mesh>

        {/* 닌자 두건 마스크 */}
        {!isWu && !isFutureZane && !isGarmadon && (
          <>
            <mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.3, 0.3, 0.2, 18]} /><meshStandardMaterial color={c(ninja.main)} /></mesh>
            <mesh position={[0, -0.14, 0]}><cylinderGeometry args={[0.295, 0.295, 0.2, 18]} /><meshStandardMaterial color={c(ninja.main)} /></mesh>
            <mesh position={[0, 0.18, 0.28]}><boxGeometry args={[0.36, 0.08, 0.06]} /><meshStandardMaterial color={c(ninja.accent)} /></mesh>
          </>
        )}

        {/* 아린(여우 귀) · 소라(고양이 귀) · 라스(호랑이 귀) */}
        {hasAnimalEars && (
          <>
            <mesh position={[-0.18, 0.34, 0]} rotation={[0, 0, 0.2]}><coneGeometry args={[0.09, 0.22, 4]} /><meshStandardMaterial color={c(ninja.accent)} /></mesh>
            <mesh position={[0.18, 0.34, 0]} rotation={[0, 0, -0.2]}><coneGeometry args={[0.09, 0.22, 4]} /><meshStandardMaterial color={c(ninja.accent)} /></mesh>
          </>
        )}

        {/* 사악한 닌자 & 도깨비 임페라토르 뿔 장식! */}
        {isEvil && (
          <>
            <mesh position={[-0.2, 0.32, 0.08]} rotation={[0, 0, 0.35]}><coneGeometry args={[0.07, 0.3, 6]} /><meshStandardMaterial color={c(ninja.accent)} /></mesh>
            <mesh position={[0.2, 0.32, 0.08]} rotation={[0, 0, -0.35]}><coneGeometry args={[0.07, 0.3, 6]} /><meshStandardMaterial color={c(ninja.accent)} /></mesh>
          </>
        )}

        {/* 마스터 우 & 미래 마스터 쟌: 하얀 수염 + 커다란 원뿔 삿갓! */}
        {(isWu || isFutureZane) && (
          <>
            <mesh position={[0, -0.26, 0.22]}><coneGeometry args={[0.2, 0.46, 8]} /><meshStandardMaterial color={isFutureZane ? '#CBD5E1' : '#F8FAFC'} /></mesh>
            <mesh position={[0, 0.3, 0]} castShadow={!isGhost}>
              <coneGeometry args={[0.56, 0.32, 22]} />
              <meshStandardMaterial color={isFutureZane ? '#06B6D4' : '#EAB308'} metalness={isFutureZane ? 0.55 : 0.2} roughness={0.3} />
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
