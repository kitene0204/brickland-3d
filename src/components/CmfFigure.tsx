import React from 'react';

interface CmfFigureProps {
  typeId: string;
  isGhost?: boolean;
  isEraseHover?: boolean;
}

/**
 * 사진 속 '🏆 레슬링 챔피언'을 포함해 레고 미니피겨 시리즈(CMF)의 최고 인기 레전드 16종
 * (핫도그 맨, 바나나 맨, 상어 수트, 닌자, 해적 선장, 중세 기사, 마법사, 카우보이,
 * 외계인, 드라큘라, 황금 왕, 공주님, 서커스 광대, 스케이터, 야광 유령)을 3D로 입체 구현합니다.
 */
export const CmfFigure: React.FC<CmfFigureProps> = ({
  typeId,
  isGhost = false,
  isEraseHover = false,
}) => {
  const transparent = isGhost || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : 1;
  const c = (hex: string) => (isEraseHover ? '#FF3B30' : hex);

  // --------------------------------------------------------------------------
  // 1. 야광 유령 (하얀 천 뒤집어쓴 클래식 레고 유령!)
  // --------------------------------------------------------------------------
  if (typeId === 'cmf_ghost') {
    return (
      <group>
        <mesh position={[0, -0.15, 0]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.38, 0.5, 1.8, 18]} />
          <meshStandardMaterial
            color={c('#ECFDF5')}
            emissive="#A7F3D0"
            emissiveIntensity={0.45}
            roughness={0.25}
            transparent={transparent}
            opacity={opacity}
          />
        </mesh>
        <mesh position={[0, 0.72, 0]} castShadow={!isGhost}>
          <sphereGeometry args={[0.38, 18, 14]} />
          <meshStandardMaterial
            color={c('#ECFDF5')}
            emissive="#A7F3D0"
            emissiveIntensity={0.45}
            roughness={0.25}
            transparent={transparent}
            opacity={opacity}
          />
        </mesh>
        {/* 까만 유령 눈 & 동그란 입 */}
        <mesh position={[-0.12, 0.65, 0.36]}><sphereGeometry args={[0.06, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
        <mesh position={[0.12, 0.65, 0.36]}><sphereGeometry args={[0.06, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
        <mesh position={[0, 0.48, 0.37]}><sphereGeometry args={[0.07, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 2. 나머지 15종 미니피겨 시리즈 기본 복장 설정
  // --------------------------------------------------------------------------
  const spec = (() => {
    switch (typeId) {
      case 'cmf_wrestler':
        // 사진 속 레슬링 챔피언: 근육질 베이지 상체 + 빨간 바지/부츠 + 빨간 글러브 + 황금 챔피언 벨트!
        return { pants: '#DC2626', torso: '#E5C29F', arms: '#E5C29F', hand: '#DC2626', skin: '#FFD54F', cape: null };
      case 'cmf_hotdog':
        return { pants: '#DC2626', torso: '#B91C1C', arms: '#DC2626', hand: '#FFD54F', skin: '#FFD54F', cape: null };
      case 'cmf_banana':
        return { pants: '#FACC15', torso: '#FACC15', arms: '#FACC15', hand: '#FFD54F', skin: '#FFD54F', cape: null };
      case 'cmf_shark':
        return { pants: '#64748B', torso: '#64748B', arms: '#64748B', hand: '#94A3B8', skin: '#FFD54F', cape: null };
      case 'cmf_ninja':
        return { pants: '#18181B', torso: '#18181B', arms: '#18181B', hand: '#18181B', skin: '#FFD54F', cape: null };
      case 'cmf_pirate':
        return { pants: '#1E293B', torso: '#B91C1C', arms: '#B91C1C', hand: '#FFD54F', skin: '#FFD54F', cape: null };
      case 'cmf_knight':
        return { pants: '#64748B', torso: '#94A3B8', arms: '#64748B', hand: '#475569', skin: '#FFD54F', cape: '#1D4ED8' };
      case 'cmf_wizard':
        return { pants: '#1D4ED8', torso: '#1E3A8A', arms: '#1D4ED8', hand: '#FFD54F', skin: '#FFD54F', cape: '#1E40AF' };
      case 'cmf_cowboy':
        return { pants: '#1E40AF', torso: '#D6B17E', arms: '#F8FAFC', hand: '#FFD54F', skin: '#FFD54F', cape: null };
      case 'cmf_alien':
        return { pants: '#4C1D95', torso: '#7C3AED', arms: '#7C3AED', hand: '#65A30D', skin: '#84CC16', cape: null };
      case 'cmf_vampire':
        return { pants: '#18181B', torso: '#18181B', arms: '#18181B', hand: '#F8FAFC', skin: '#F8FAFC', cape: '#991B1B' };
      case 'cmf_king':
        return { pants: '#1E3A8A', torso: '#1D4ED8', arms: '#DC2626', hand: '#FFD54F', skin: '#FFD54F', cape: '#DC2626' };
      case 'cmf_princess':
        return { pants: '#F472B6', torso: '#EC4899', arms: '#F472B6', hand: '#FFD54F', skin: '#FFD54F', cape: null };
      case 'cmf_clown':
        return { pants: '#2563EB', torso: '#FACC15', arms: '#EF4444', hand: '#FFFFFF', skin: '#FFFFFF', cape: null };
      case 'cmf_skater':
      default:
        return { pants: '#334155', torso: '#0EA5E9', arms: '#0EA5E9', hand: '#FFD54F', skin: '#FFD54F', cape: null };
    }
  })();

  return (
    <group>
      {/* 스케이터 발 밑 스케이트보드! */}
      {typeId === 'cmf_skater' && (
        <group position={[0, -1.12, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.42, 0.08, 1.15]} />
            <meshStandardMaterial color="#EF4444" />
          </mesh>
          {[-0.36, 0.36].map((z, i) => (
            <mesh key={i} position={[0, -0.06, z]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.07, 0.07, 0.44, 12]} />
              <meshStandardMaterial color="#FACC15" />
            </mesh>
          ))}
        </group>
      )}

      {/* 1. 두 다리 (공주님은 풍성한 분홍 드레스!) */}
      {typeId === 'cmf_princess' ? (
        <mesh position={[0, -0.78, 0]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.32, 0.5, 0.82, 16]} />
          <meshStandardMaterial color={c('#F472B6')} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
      ) : (
        <>
          {[-0.17, 0.17].map((x, i) => (
            <mesh key={i} position={[x, -0.82, 0]} castShadow={!isGhost}>
              <boxGeometry args={[0.26, 0.72, 0.34]} />
              <meshStandardMaterial color={c(spec.pants)} roughness={0.3} transparent={transparent} opacity={opacity} />
            </mesh>
          ))}
          <mesh position={[0, -0.4, 0]}>
            <boxGeometry args={[0.62, 0.14, 0.34]} />
            <meshStandardMaterial color={c(spec.pants)} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
        </>
      )}

      {/* 레슬링 챔피언 빨간 바지 흰 줄무늬 디테일 */}
      {typeId === 'cmf_wrestler' && (
        <mesh position={[0, -0.78, 0.18]}>
          <boxGeometry args={[0.62, 0.09, 0.03]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
      )}

      {/* 2. 상체 */}
      <mesh position={[0, -0.02, 0]} castShadow={!isGhost}>
        <boxGeometry args={[0.64, 0.66, 0.36]} />
        <meshStandardMaterial color={c(spec.torso)} roughness={0.28} transparent={transparent} opacity={opacity} />
      </mesh>

      {/* 🏆 레슬링 챔피언 황금 챔피언 벨트! */}
      {typeId === 'cmf_wrestler' && (
        <group position={[0, -0.24, 0.19]}>
          <mesh><boxGeometry args={[0.66, 0.14, 0.04]} /><meshStandardMaterial color="#18181B" /></mesh>
          <mesh position={[0, 0, 0.02]}><cylinderGeometry args={[0.13, 0.13, 0.04, 16]} /><meshStandardMaterial color="#FACC15" metalness={0.75} roughness={0.2} /></mesh>
          <mesh position={[-0.2, 0, 0.015]}><boxGeometry args={[0.1, 0.09, 0.03]} /><meshStandardMaterial color="#FACC15" metalness={0.7} /></mesh>
          <mesh position={[0.2, 0, 0.015]}><boxGeometry args={[0.1, 0.09, 0.03]} /><meshStandardMaterial color="#FACC15" metalness={0.7} /></mesh>
        </group>
      )}

      {/* 🌭 핫도그 맨 거대한 핫도그 빵 + 소시지 + 노란 머스타드 코스튬! */}
      {typeId === 'cmf_hotdog' && (
        <group position={[0, 0.18, 0]}>
          <mesh position={[0, 0, -0.04]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.42, 0.42, 1.35, 18]} />
            <meshStandardMaterial color="#D97706" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.16]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.26, 0.26, 1.48, 16]} />
            <meshStandardMaterial color="#B91C1C" roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.1, 0.42]}>
            <boxGeometry args={[0.08, 0.85, 0.05]} />
            <meshStandardMaterial color="#FACC15" />
          </mesh>
        </group>
      )}

      {/* 🍌 바나나 맨 거대한 노란 바나나 코스튬! */}
      {typeId === 'cmf_banana' && (
        <group position={[0, 0.22, -0.04]}>
          <mesh castShadow={!isGhost}>
            <cylinderGeometry args={[0.38, 0.42, 1.55, 16]} />
            <meshStandardMaterial color="#FACC15" roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.86, 0]}>
            <cylinderGeometry args={[0.1, 0.14, 0.22, 10]} />
            <meshStandardMaterial color="#78350F" />
          </mesh>
        </group>
      )}

      {/* 망토 (기사, 마법사, 드라큘라, 황금 왕) */}
      {spec.cape && (
        <mesh position={[0, -0.26, -0.24]} rotation={[0.16, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.72, 1.16, 0.06]} />
          <meshStandardMaterial color={c(spec.cape)} roughness={0.45} transparent={transparent} opacity={opacity} />
        </mesh>
      )}

      {/* 3. 양팔 & 손 (레슬링 챔피언은 오른팔을 번쩍 들어 우승 포즈!!) */}
      {[-0.42, 0.42].map((x, i) => {
        const isRaised = typeId === 'cmf_wrestler' && i === 0;
        return (
          <group
            key={i}
            position={[x, isRaised ? 0.22 : -0.02, isRaised ? 0.06 : 0]}
            rotation={[isRaised ? -2.4 : 0, 0, isRaised ? 0.2 : 0]}
          >
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.18, 0.54, 0.22]} />
              <meshStandardMaterial color={c(spec.arms)} roughness={0.3} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.32, 0.04]}>
              <cylinderGeometry args={[0.09, 0.09, 0.14, 14]} />
              <meshStandardMaterial color={c(spec.hand)} />
            </mesh>
          </group>
        );
      })}

      {/* 4. 캐릭터별 소품 & 무기! */}
      {/* 닌자 등 뒤 카타나 검 */}
      {typeId === 'cmf_ninja' && (
        <mesh position={[0.12, 0.18, -0.24]} rotation={[0, 0, -0.45]} castShadow={!isGhost}>
          <boxGeometry args={[0.08, 1.25, 0.06]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.6} />
        </mesh>
      )}
      {/* 해적 선장 & 기사 검 */}
      {(typeId === 'cmf_pirate' || typeId === 'cmf_knight') && (
        <group position={[0.46, -0.18, 0.32]} rotation={[Math.PI / 4, 0, 0]}>
          <mesh position={[0, -0.1, 0]}><boxGeometry args={[0.08, 0.2, 0.08]} /><meshStandardMaterial color="#FACC15" /></mesh>
          <mesh position={[0, 0.34, 0]}><boxGeometry args={[0.09, 0.68, 0.05]} /><meshStandardMaterial color="#E2E8F0" metalness={0.7} /></mesh>
        </group>
      )}
      {/* 마법사 & 황금 왕 지팡이 */}
      {(typeId === 'cmf_wizard' || typeId === 'cmf_king') && (
        <group position={[0.46, 0.02, 0.26]}>
          <mesh><cylinderGeometry args={[0.04, 0.04, 1.3, 10]} /><meshStandardMaterial color={typeId === 'cmf_king' ? '#FACC15' : '#78350F'} /></mesh>
          <mesh position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshStandardMaterial color={typeId === 'cmf_king' ? '#EF4444' : '#38BDF8'} emissive={typeId === 'cmf_wizard' ? '#38BDF8' : '#000000'} emissiveIntensity={0.8} />
          </mesh>
        </group>
      )}

      {/* 5. 머리 & 얼굴 */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.12, 14]} />
        <meshStandardMaterial color={c(spec.skin)} />
      </mesh>
      <group position={[0, 0.62, 0]}>
        <mesh castShadow={!isGhost}>
          <cylinderGeometry args={[0.27, 0.27, 0.44, 22]} />
          <meshStandardMaterial color={c(spec.skin)} roughness={0.22} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[-0.1, 0.05, 0.265]}><sphereGeometry args={[0.038, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
        <mesh position={[0.1, 0.05, 0.265]}><sphereGeometry args={[0.038, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
        <mesh position={[0, -0.07, 0.265]}><boxGeometry args={[0.15, 0.035, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>

        {/* 광대 빨간 코! */}
        {typeId === 'cmf_clown' && (
          <mesh position={[0, -0.01, 0.29]}><sphereGeometry args={[0.065, 12, 12]} /><meshStandardMaterial color="#EF4444" /></mesh>
        )}
        {/* 마법사 하얀 긴 수염! */}
        {typeId === 'cmf_wizard' && (
          <mesh position={[0, -0.26, 0.22]}><coneGeometry args={[0.2, 0.48, 8]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
        )}
      </group>

      {/* 6. 캐릭터별 모자 · 헤어 · 왕관 · 상어 탈 */}
      {(typeId === 'cmf_wrestler' || typeId === 'cmf_vampire') && (
        // 까만 올백 머리!
        <mesh position={[0, 0.85, -0.02]}><sphereGeometry args={[0.29, 18, 12, 0, Math.PI * 2, 0, Math.PI / 1.8]} /><meshStandardMaterial color="#18181B" /></mesh>
      )}
      {typeId === 'cmf_ninja' && (
        // 검은 닌자 두건
        <mesh position={[0, 0.65, -0.02]}><cylinderGeometry args={[0.3, 0.3, 0.5, 18]} /><meshStandardMaterial color="#18181B" /></mesh>
      )}
      {typeId === 'cmf_shark' && (
        // 회색 상어 수트 탈 + 등지느러미!
        <group position={[0, 0.66, -0.04]}>
          <mesh><sphereGeometry args={[0.37, 18, 14]} /><meshStandardMaterial color="#64748B" /></mesh>
          <mesh position={[0, 0.42, -0.06]} rotation={[-0.35, 0, 0]}><coneGeometry args={[0.14, 0.38, 4]} /><meshStandardMaterial color="#475569" /></mesh>
        </group>
      )}
      {typeId === 'cmf_pirate' && (
        // 검정 삼각 해적 모자
        <group position={[0, 0.9, 0]}>
          <mesh><boxGeometry args={[0.78, 0.22, 0.42]} /><meshStandardMaterial color="#18181B" /></mesh>
          <mesh position={[0, 0.02, 0.22]}><sphereGeometry args={[0.07, 10, 10]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        </group>
      )}
      {typeId === 'cmf_knight' && (
        // 은색 기사 투구 + 파랑 깃털
        <group position={[0, 0.72, 0]}>
          <mesh><cylinderGeometry args={[0.31, 0.31, 0.46, 18]} /><meshStandardMaterial color="#94A3B8" metalness={0.6} /></mesh>
          <mesh position={[0, 0.34, -0.06]}><boxGeometry args={[0.08, 0.3, 0.28]} /><meshStandardMaterial color="#2563EB" /></mesh>
        </group>
      )}
      {typeId === 'cmf_wizard' && (
        // 파랑 뾰족 마법사 모자
        <group position={[0, 0.88, 0]}>
          <mesh><cylinderGeometry args={[0.46, 0.46, 0.06, 20]} /><meshStandardMaterial color="#1E3A8A" /></mesh>
          <mesh position={[0, 0.34, 0]}><coneGeometry args={[0.3, 0.66, 16]} /><meshStandardMaterial color="#1D4ED8" /></mesh>
        </group>
      )}
      {typeId === 'cmf_cowboy' && (
        // 갈색 카우보이 모자
        <group position={[0, 0.88, 0]}>
          <mesh><cylinderGeometry args={[0.48, 0.48, 0.06, 20]} /><meshStandardMaterial color="#78350F" /></mesh>
          <mesh position={[0, 0.14, 0]}><cylinderGeometry args={[0.26, 0.3, 0.24, 18]} /><meshStandardMaterial color="#92400E" /></mesh>
        </group>
      )}
      {typeId === 'cmf_alien' && (
        // 외계인 더듬이 2개!
        <group position={[0, 0.88, 0]}>
          <mesh position={[-0.14, 0.16, 0]} rotation={[0, 0, 0.3]}><cylinderGeometry args={[0.03, 0.03, 0.3, 8]} /><meshStandardMaterial color="#84CC16" /></mesh>
          <mesh position={[0.14, 0.16, 0]} rotation={[0, 0, -0.3]}><cylinderGeometry args={[0.03, 0.03, 0.3, 8]} /><meshStandardMaterial color="#84CC16" /></mesh>
          <mesh position={[-0.2, 0.3, 0]}><sphereGeometry args={[0.07, 10, 10]} /><meshStandardMaterial color="#BEF264" /></mesh>
          <mesh position={[0.2, 0.3, 0]}><sphereGeometry args={[0.07, 10, 10]} /><meshStandardMaterial color="#BEF264" /></mesh>
        </group>
      )}
      {(typeId === 'cmf_king' || typeId === 'cmf_princess') && (
        // 황금 왕관!
        <group position={[0, 0.9, 0]}>
          <mesh><cylinderGeometry args={[0.28, 0.26, 0.2, 16]} /><meshStandardMaterial color="#FACC15" metalness={0.75} roughness={0.2} /></mesh>
          {[0, 1, 2, 3].map((idx) => {
            const ang = (idx * Math.PI) / 2;
            return (
              <mesh key={idx} position={[Math.cos(ang) * 0.22, 0.14, Math.sin(ang) * 0.22]}>
                <coneGeometry args={[0.07, 0.14, 4]} />
                <meshStandardMaterial color="#FACC15" metalness={0.75} />
              </mesh>
            );
          })}
        </group>
      )}
      {typeId === 'cmf_clown' && (
        // 알록달록 광대 머리
        <group position={[0, 0.86, 0]}>
          <mesh position={[-0.28, -0.06, 0]}><sphereGeometry args={[0.16, 12, 12]} /><meshStandardMaterial color="#EF4444" /></mesh>
          <mesh position={[0.28, -0.06, 0]}><sphereGeometry args={[0.16, 12, 12]} /><meshStandardMaterial color="#3B82F6" /></mesh>
          <mesh position={[0, 0.16, 0]}><coneGeometry args={[0.18, 0.32, 12]} /><meshStandardMaterial color="#22C55E" /></mesh>
        </group>
      )}
      {typeId === 'cmf_skater' && (
        // 빨간 비니 모자
        <mesh position={[0, 0.86, 0]}><sphereGeometry args={[0.3, 18, 12, 0, Math.PI * 2, 0, Math.PI / 1.9]} /><meshStandardMaterial color="#EF4444" /></mesh>
      )}
    </group>
  );
};
