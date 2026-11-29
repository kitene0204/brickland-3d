import React from 'react';

interface LegoMinifigureProps {
  typeId: string;
  customColor: string;    // '꼬마 손님' 피규어의 옷/모자 색상에 적용됩니다
  isGhost?: boolean;
  isEraseHover?: boolean;
}

/**
 * 10종의 상황별 3D 레고 미니피규어(경찰관, 소방관, 의사, 피자 요리사, 마트 점원,
 * 우주비행사, 공룡 탐험가, 픽셀 용사, 미니 로봇, 커스텀 꼬마 손님)를 입체적으로 렌더링합니다.
 * 전체 높이는 2.4단위(heightUnits: 6)이며, 정면은 +Z 방향을 바라봅니다.
 */
export const LegoMinifigure: React.FC<LegoMinifigureProps> = ({
  typeId,
  customColor,
  isGhost = false,
  isEraseHover = false,
}) => {
  // 직업별 기본 유니폼 색상 설정
  const outfit = (() => {
    switch (typeId) {
      case 'fig_police':
        return { pants: '#1E293B', torso: '#1D4ED8', arms: '#1D4ED8', skin: '#FFD54F', hat: '#1E3A8A' };
      case 'fig_fire':
        return { pants: '#991B1B', torso: '#DC2626', arms: '#DC2626', skin: '#FFD54F', hat: '#FACC15' };
      case 'fig_doctor':
        return { pants: '#38BDF8', torso: '#F8FAFC', arms: '#F8FAFC', skin: '#FFD54F', hat: '#475569' };
      case 'fig_chef':
        return { pants: '#334155', torso: '#FFFFFF', arms: '#FFFFFF', skin: '#FFD54F', hat: '#FFFFFF' };
      case 'fig_mart':
        return { pants: '#334155', torso: '#FFFFFF', arms: '#FFFFFF', skin: '#FFD54F', hat: '#E52521' };
      case 'fig_astro':
        return { pants: '#F1F5F9', torso: '#FFFFFF', arms: '#F8FAFC', skin: '#FFD54F', hat: '#FFFFFF' };
      case 'fig_explorer':
        return { pants: '#78350F', torso: '#D6B17E', arms: '#D6B17E', skin: '#FFD54F', hat: '#92400E' };
      case 'fig_pixel':
        return { pants: '#3B3B98', torso: '#00B8D4', arms: '#00B8D4', skin: '#E0AC69', hat: '#5D4037' };
      case 'fig_robot':
        return { pants: '#475569', torso: '#94A3B8', arms: '#64748B', skin: '#CBD5E1', hat: '#0284C7' };
      case 'fig_builder':
        return { pants: '#1E3A8A', torso: '#F97316', arms: '#F97316', skin: '#FFD54F', hat: '#FACC15' };
      case 'fig_farmer':
        return { pants: '#2563EB', torso: '#DC2626', arms: '#DC2626', skin: '#FFD54F', hat: '#EAB308' };
      case 'fig_pilot':
        return { pants: '#0F172A', torso: '#1E3A8A', arms: '#1E3A8A', skin: '#FFD54F', hat: '#0F172A' };
      case 'fig_teacher':
        return { pants: '#334155', torso: '#EC4899', arms: '#EC4899', skin: '#FFD54F', hat: '#78350F' };
      case 'fig_soccer':
        return { pants: '#FFFFFF', torso: '#16A34A', arms: '#16A34A', skin: '#FFD54F', hat: '#111827' };
      case 'fig_pirate':
        return { pants: '#78350F', torso: '#F1F5F9', arms: '#B91C1C', skin: '#FFD54F', hat: '#111827' };
      case 'fig_knight':
        return { pants: '#64748B', torso: '#94A3B8', arms: '#94A3B8', skin: '#FFD54F', hat: '#CBD5E1' };
      case 'fig_scientist':
        return { pants: '#334155', torso: '#FFFFFF', arms: '#FFFFFF', skin: '#FFD54F', hat: '#9CA3AF' };
      case 'fig_mail':
        return { pants: '#1E3A8A', torso: '#E11D48', arms: '#E11D48', skin: '#FFD54F', hat: '#E11D48' };
      case 'fig_diver':
        return { pants: '#111827', torso: '#111827', arms: '#0EA5E9', skin: '#FFD54F', hat: '#FACC15' };
      case 'fig_kid':
      default:
        return { pants: '#1E40AF', torso: customColor, arms: customColor, skin: '#FFD54F', hat: customColor };
    }
  })();

  const transparent = isGhost || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : 1;
  const tint = (c: string) => (isEraseHover ? '#FF3B30' : c);

  const isPixel = typeId === 'fig_pixel';
  const isRobot = typeId === 'fig_robot';

  return (
    <group>
      {/* 1. 두 다리 (바지 & 신발) */}
      {[-0.17, 0.17].map((xPos, idx) => (
        <group key={idx} position={[xPos, -0.82, 0]}>
          <mesh castShadow={!isGhost} receiveShadow={!isGhost}>
            <boxGeometry args={[0.26, 0.72, 0.34]} />
            <meshStandardMaterial color={tint(outfit.pants)} roughness={0.32} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 살짝 앞으로 나온 발끝 */}
          <mesh position={[0, -0.26, 0.08]} castShadow={!isGhost}>
            <boxGeometry args={[0.26, 0.2, 0.24]} />
            <meshStandardMaterial color={tint(outfit.pants)} roughness={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      ))}

      {/* 2. 골반 / 허리 띠 */}
      <mesh position={[0, -0.4, 0]} castShadow={!isGhost}>
        <boxGeometry args={[0.62, 0.14, 0.34]} />
        <meshStandardMaterial color={tint(outfit.pants)} roughness={0.32} transparent={transparent} opacity={opacity} />
      </mesh>

      {/* 3. 상체 (유니폼 몸통) */}
      <mesh position={[0, -0.02, 0]} castShadow={!isGhost} receiveShadow={!isGhost}>
        <boxGeometry args={[0.64, 0.66, 0.36]} />
        <meshStandardMaterial color={tint(outfit.torso)} roughness={0.28} transparent={transparent} opacity={opacity} />
      </mesh>

      {/* 직업별 상체 포인트 디테일 */}
      {typeId === 'fig_police' && (
        // 금색 경찰 배지 & 검은 넥타이
        <group position={[0, 0.04, 0.19]}>
          <mesh position={[0.14, 0.08, 0]}>
            <boxGeometry args={[0.12, 0.12, 0.03]} />
            <meshStandardMaterial color="#FACC15" metalness={0.5} roughness={0.25} />
          </mesh>
          <mesh position={[0, -0.04, 0]}>
            <boxGeometry args={[0.08, 0.34, 0.02]} />
            <meshStandardMaterial color="#0F172A" />
          </mesh>
        </group>
      )}

      {typeId === 'fig_fire' && (
        // 소방관 노란 형광 안전 띠 2줄
        <group position={[0, -0.02, 0]}>
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[0.66, 0.09, 0.38]} />
            <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.2} />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <boxGeometry args={[0.66, 0.09, 0.38]} />
            <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.2} />
          </mesh>
        </group>
      )}

      {typeId === 'fig_doctor' && (
        // 의사 빨간 십자가 마크
        <group position={[0.13, 0.08, 0.19]}>
          <mesh>
            <boxGeometry args={[0.18, 0.06, 0.03]} />
            <meshStandardMaterial color="#EF4444" />
          </mesh>
          <mesh>
            <boxGeometry args={[0.06, 0.18, 0.03]} />
            <meshStandardMaterial color="#EF4444" />
          </mesh>
        </group>
      )}

      {typeId === 'fig_chef' && (
        // 피자 요리사 빨간 스카프 & 단추 2개
        <group position={[0, 0.02, 0.19]}>
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[0.42, 0.1, 0.04]} />
            <meshStandardMaterial color="#E52521" />
          </mesh>
          <mesh position={[-0.1, 0.02, 0]}>
            <sphereGeometry args={[0.04, 10, 10]} />
            <meshStandardMaterial color="#1E293B" />
          </mesh>
          <mesh position={[0.1, 0.02, 0]}>
            <sphereGeometry args={[0.04, 10, 10]} />
            <meshStandardMaterial color="#1E293B" />
          </mesh>
        </group>
      )}

      {typeId === 'fig_mart' && (
        // 다이소 스타일 마트 점원 빨간 앞치마!
        <mesh position={[0, -0.14, 0.19]}>
          <boxGeometry args={[0.52, 0.44, 0.04]} />
          <meshStandardMaterial color="#E52521" roughness={0.3} />
        </mesh>
      )}

      {typeId === 'fig_astro' && (
        // 우주비행사 가슴 제어판 + 등 산소통(백팩)!
        <>
          <mesh position={[0, 0.04, 0.19]}>
            <boxGeometry args={[0.32, 0.24, 0.05]} />
            <meshStandardMaterial color="#94A3B8" />
          </mesh>
          <mesh position={[0, 0.06, -0.28]} castShadow={!isGhost}>
            <boxGeometry args={[0.5, 0.56, 0.22]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.25} transparent={transparent} opacity={opacity} />
          </mesh>
        </>
      )}

      {typeId === 'fig_robot' && (
        // 미니 로봇 가슴 빛나는 코어
        <mesh position={[0, 0.02, 0.19]}>
          <cylinderGeometry args={[0.12, 0.12, 0.05, 16]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.6} />
        </mesh>
      )}

      {/* 4. 양팔 & 손 */}
      {[-0.42, 0.42].map((xPos, idx) => (
        <group key={idx} position={[xPos, -0.02, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.18, 0.54, 0.22]} />
            <meshStandardMaterial color={tint(outfit.arms)} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 레고 손 */}
          <mesh position={[0, -0.32, 0.04]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.09, 0.09, 0.14, 14]} />
            <meshStandardMaterial color={tint(outfit.skin)} roughness={0.25} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      ))}

      {/* 픽셀 용사의 오른손 빛나는 다이아몬드 검! */}
      {isPixel && (
        <group position={[0.45, -0.22, 0.34]} rotation={[Math.PI / 4, 0, 0]}>
          <mesh position={[0, -0.12, 0]}>
            <boxGeometry args={[0.08, 0.22, 0.08]} />
            <meshStandardMaterial color="#5D4037" />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[0.26, 0.07, 0.08]} />
            <meshStandardMaterial color="#00ACC1" />
          </mesh>
          <mesh position={[0, 0.36, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.1, 0.62, 0.05]} />
            <meshStandardMaterial color="#4DD0E1" emissive="#26C6DA" emissiveIntensity={0.35} roughness={0.15} />
          </mesh>
        </group>
      )}

      {/* 5. 목 & 머리 */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.12, 14]} />
        <meshStandardMaterial color={tint(outfit.skin)} roughness={0.25} transparent={transparent} opacity={opacity} />
      </mesh>

      {isPixel ? (
        // 마인크래프트풍 네모 픽셀 머리 + 갈색 머리카락
        <group position={[0, 0.64, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.52, 0.52, 0.52]} />
            <meshStandardMaterial color={tint(outfit.skin)} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[0.54, 0.14, 0.54]} />
            <meshStandardMaterial color="#5D4037" />
          </mesh>
          {/* 픽셀 눈 */}
          <mesh position={[-0.12, 0.02, 0.27]}>
            <boxGeometry args={[0.1, 0.08, 0.02]} />
            <meshStandardMaterial color="#1E293B" />
          </mesh>
          <mesh position={[0.12, 0.02, 0.27]}>
            <boxGeometry args={[0.1, 0.08, 0.02]} />
            <meshStandardMaterial color="#1E293B" />
          </mesh>
        </group>
      ) : (
        // 클래식 둥근 레고 머리 + 귀여운 눈 & 웃는 입
        <group position={[0, 0.62, 0]}>
          <mesh castShadow={!isGhost}>
            <cylinderGeometry args={[0.27, 0.27, 0.44, 22]} />
            <meshStandardMaterial color={tint(outfit.skin)} roughness={0.22} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 얼굴 표정 (우주비행사는 헬멧 바이저로 덮고, 로봇은 빛나는 고글!) */}
          {isRobot ? (
            <mesh position={[0, 0.03, 0.24]}>
              <boxGeometry args={[0.38, 0.14, 0.08]} />
              <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.65} />
            </mesh>
          ) : (
            <>
              <mesh position={[-0.1, 0.05, 0.265]}>
                <sphereGeometry args={[0.038, 10, 10]} />
                <meshStandardMaterial color="#111827" />
              </mesh>
              <mesh position={[0.1, 0.05, 0.265]}>
                <sphereGeometry args={[0.038, 10, 10]} />
                <meshStandardMaterial color="#111827" />
              </mesh>
              <mesh position={[0, -0.07, 0.265]}>
                <boxGeometry args={[0.16, 0.035, 0.02]} />
                <meshStandardMaterial color="#111827" />
              </mesh>
            </>
          )}
        </group>
      )}

      {/* 6. 직업별 시그니처 3D 모자 · 헬멧 */}
      {typeId === 'fig_police' && (
        <group position={[0, 0.9, 0]}>
          <mesh castShadow={!isGhost}>
            <cylinderGeometry args={[0.31, 0.29, 0.22, 20]} />
            <meshStandardMaterial color={tint(outfit.hat)} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, -0.08, 0.2]}>
            <boxGeometry args={[0.42, 0.06, 0.26]} />
            <meshStandardMaterial color="#0F172A" />
          </mesh>
          <mesh position={[0, 0.02, 0.3]}>
            <boxGeometry args={[0.1, 0.1, 0.04]} />
            <meshStandardMaterial color="#FACC15" metalness={0.5} />
          </mesh>
        </group>
      )}

      {typeId === 'fig_fire' && (
        <group position={[0, 0.88, 0]}>
          <mesh castShadow={!isGhost}>
            <sphereGeometry args={[0.32, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={tint(outfit.hat)} roughness={0.25} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0.02, -0.1]}>
            <cylinderGeometry args={[0.36, 0.4, 0.08, 20]} />
            <meshStandardMaterial color={tint(outfit.hat)} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.14, 0.29]}>
            <boxGeometry args={[0.14, 0.14, 0.05]} />
            <meshStandardMaterial color="#E52521" />
          </mesh>
        </group>
      )}

      {typeId === 'fig_doctor' && (
        <group position={[0, 0.85, 0]}>
          <mesh>
            <cylinderGeometry args={[0.28, 0.28, 0.12, 20]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          {/* 의사 이마 반사경 */}
          <mesh position={[0, 0.02, 0.29]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.04, 16]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.7} roughness={0.15} />
          </mesh>
        </group>
      )}

      {typeId === 'fig_chef' && (
        // 높고 볼록한 하얀 셰프 모자!
        <group position={[0, 0.96, 0]}>
          <mesh castShadow={!isGhost}>
            <cylinderGeometry args={[0.34, 0.28, 0.34, 20]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0.18, 0]} castShadow={!isGhost}>
            <sphereGeometry args={[0.32, 18, 14]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      )}

      {(typeId === 'fig_mart' || typeId === 'fig_kid') && (
        // 캡 모자 (마트 점원=빨강, 꼬마 손님=사용자 선택 색상!)
        <group position={[0, 0.85, 0]}>
          <mesh castShadow={!isGhost}>
            <sphereGeometry args={[0.29, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={tint(outfit.hat)} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0.02, 0.2]}>
            <boxGeometry args={[0.4, 0.06, 0.24]} />
            <meshStandardMaterial color={tint(outfit.hat)} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      )}

      {typeId === 'fig_astro' && (
        // 하얀 우주 헬멧 + 반짝이는 황금 바이저!
        <group position={[0, 0.65, 0]}>
          <mesh castShadow={!isGhost}>
            <sphereGeometry args={[0.36, 22, 18]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.2} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0.02, 0.2]}>
            <sphereGeometry args={[0.26, 18, 14]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.85} roughness={0.12} />
          </mesh>
        </group>
      )}

      {typeId === 'fig_explorer' && (
        // 챙 넓은 갈색 공룡 탐험가 모자!
        <group position={[0, 0.87, 0]}>
          <mesh castShadow={!isGhost}>
            <cylinderGeometry args={[0.26, 0.3, 0.22, 18]} />
            <meshStandardMaterial color="#92400E" roughness={0.45} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, -0.08, 0]}>
            <cylinderGeometry args={[0.46, 0.46, 0.06, 22]} />
            <meshStandardMaterial color="#78350F" roughness={0.45} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      )}

      {/* 새로 추가한 피규어들의 모자·머리카락 */}
      {(() => {
        const m = { roughness: 0.35, transparent, opacity };
        const hat = tint(outfit.hat);
        const cs = !isGhost;
        switch (typeId) {
          case 'fig_builder':
          case 'fig_knight':
            // 둥근 안전모 / 기사 투구
            return (
              <group position={[0, 0.84, 0]}>
                <mesh castShadow={cs}>
                  <sphereGeometry args={[0.31, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
                  <meshStandardMaterial color={hat} {...m} metalness={typeId === 'fig_knight' ? 0.7 : 0.05} />
                </mesh>
                <mesh position={[0, 0.01, 0]}>
                  <cylinderGeometry args={[typeId === 'fig_knight' ? 0.32 : 0.38, typeId === 'fig_knight' ? 0.32 : 0.38, 0.04, 20]} />
                  <meshStandardMaterial color={hat} {...m} />
                </mesh>
                {typeId === 'fig_knight' && (
                  <mesh position={[0, 0.36, 0]}>
                    <coneGeometry args={[0.06, 0.24, 8]} />
                    <meshStandardMaterial color="#DC2626" />
                  </mesh>
                )}
              </group>
            );
          case 'fig_farmer':
          case 'fig_pirate':
            // 챙 넓은 밀짚모자 / 해적 모자
            return (
              <group position={[0, 0.9, 0]}>
                <mesh castShadow={cs}>
                  <cylinderGeometry args={[0.24, 0.29, 0.22, 18]} />
                  <meshStandardMaterial color={hat} {...m} />
                </mesh>
                <mesh position={[0, -0.09, 0]}>
                  <cylinderGeometry args={[0.5, 0.5, 0.05, typeId === 'fig_pirate' ? 3 : 22]} />
                  <meshStandardMaterial color={hat} {...m} />
                </mesh>
                {typeId === 'fig_pirate' && (
                  <mesh position={[0, 0.02, 0.27]}>
                    <boxGeometry args={[0.1, 0.1, 0.02]} />
                    <meshStandardMaterial color="#FFFFFF" />
                  </mesh>
                )}
              </group>
            );
          case 'fig_pilot':
          case 'fig_mail':
            // 챙 달린 모자
            return (
              <group position={[0, 0.9, 0]}>
                <mesh castShadow={cs}>
                  <cylinderGeometry args={[0.3, 0.28, 0.16, 20]} />
                  <meshStandardMaterial color={hat} {...m} />
                </mesh>
                <mesh position={[0, -0.06, 0.26]}>
                  <boxGeometry args={[0.4, 0.04, 0.2]} />
                  <meshStandardMaterial color="#111827" {...m} />
                </mesh>
                {typeId === 'fig_pilot' && (
                  <mesh position={[0, 0.02, 0.29]}>
                    <boxGeometry args={[0.14, 0.06, 0.02]} />
                    <meshStandardMaterial color="#FACC15" metalness={0.6} />
                  </mesh>
                )}
              </group>
            );
          case 'fig_teacher':
          case 'fig_soccer':
          case 'fig_scientist':
            // 머리카락 (과학자는 부스스한 머리)
            return (
              <group position={[0, 0.86, 0]}>
                <mesh castShadow={cs}>
                  <sphereGeometry args={[0.3, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
                  <meshStandardMaterial color={hat} {...m} />
                </mesh>
                <mesh position={[0, -0.18, -0.12]}>
                  <boxGeometry args={[0.56, typeId === 'fig_teacher' ? 0.5 : 0.3, 0.22]} />
                  <meshStandardMaterial color={hat} {...m} />
                </mesh>
                {typeId === 'fig_scientist' &&
                  [-0.28, 0.28].map((x) => (
                    <mesh key={x} position={[x, -0.08, 0]}>
                      <sphereGeometry args={[0.13, 10, 8]} />
                      <meshStandardMaterial color={hat} {...m} />
                    </mesh>
                  ))}
              </group>
            );
          case 'fig_diver':
            // 잠수 마스크 + 노란 산소통
            return (
              <group>
                <mesh position={[0, 0.66, 0.25]}>
                  <boxGeometry args={[0.46, 0.2, 0.06]} />
                  <meshStandardMaterial color="#38BDF8" transparent opacity={0.6} roughness={0.05} />
                </mesh>
                <mesh position={[0, 0.66, 0]}>
                  <cylinderGeometry args={[0.285, 0.285, 0.08, 20]} />
                  <meshStandardMaterial color="#111827" />
                </mesh>
                {[-0.12, 0.12].map((x) => (
                  <mesh key={x} position={[x, 0, -0.28]} castShadow={cs}>
                    <cylinderGeometry args={[0.1, 0.1, 0.56, 12]} />
                    <meshStandardMaterial color={hat} {...m} />
                  </mesh>
                ))}
              </group>
            );
          default:
            return null;
        }
      })()}

      {isRobot && (
        // 미니 로봇 머리 안테나
        <group position={[0, 0.94, 0]}>
          <mesh>
            <cylinderGeometry args={[0.04, 0.05, 0.26, 10]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.4} />
          </mesh>
        </group>
      )}
    </group>
  );
};
