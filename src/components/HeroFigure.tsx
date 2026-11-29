import React from 'react';

interface HeroFigureProps {
  typeId: string;
  isGhost?: boolean;
  isEraseHover?: boolean;
}

/**
 * 쿠팡 사진 속 슈퍼히어로 레고 미니피규어 8종 + 보너스 아이언맨/스파이더맨 총 10종을
 * 날개, 둥근 별 방패, 번개 망치(묠니르), 스톰브레이커 도끼, 망토, 황금 쌍뿔 투구,
 * 빛나는 초록 마법 에너지 등 시그니처 장비까지 3D로 입체 구현한 컴포넌트입니다.
 */
export const HeroFigure: React.FC<HeroFigureProps> = ({
  typeId,
  isGhost = false,
  isEraseHover = false,
}) => {
  const transparent = isGhost || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : 1;
  const c = (hex: string) => (isEraseHover ? '#FF3B30' : hex);

  const spec = (() => {
    switch (typeId) {
      case 'hero_falcon_cap':
        return { pants: '#1D4ED8', torso: '#F8FAFC', arms: '#1D4ED8', head: '#8D5524', cape: null, accent: '#E52521' };
      case 'hero_thor_storm':
        return { pants: '#1E293B', torso: '#1E3A8A', arms: '#1E293B', head: '#F5CBA7', cape: '#DC2626', accent: '#38BDF8' };
      case 'hero_panther':
        return { pants: '#111827', torso: '#18181B', arms: '#111827', head: '#18181B', cape: null, accent: '#CBD5E1' };
      case 'hero_doom':
        return { pants: '#334155', torso: '#16A34A', arms: '#64748B', head: '#CBD5E1', cape: '#15803D', accent: '#16A34A' };
      case 'hero_magic_doom':
        return { pants: '#334155', torso: '#3F6212', arms: '#4D7C0F', head: '#E2E8F0', cape: '#365314', accent: '#22C55E' };
      case 'hero_dark_axe':
        return { pants: '#18181B', torso: '#27272A', arms: '#18181B', head: '#D4D4D8', cape: '#09090B', accent: '#94A3B8' };
      case 'hero_dual_thor':
        return { pants: '#1E293B', torso: '#334155', arms: '#F5CBA7', head: '#F5CBA7', cape: '#B91C1C', accent: '#94A3B8' };
      case 'hero_loki':
        return { pants: '#14532D', torso: '#166534', arms: '#14532D', head: '#F5CBA7', cape: '#15803D', accent: '#FACC15' };
      case 'hero_ironman':
        return { pants: '#B91C1C', torso: '#DC2626', arms: '#DC2626', head: '#DC2626', cape: null, accent: '#FACC15' };
      case 'hero_spiderman':
      default:
        return { pants: '#1D4ED8', torso: '#DC2626', arms: '#DC2626', head: '#DC2626', cape: null, accent: '#FFFFFF' };
    }
  })();

  return (
    <group>
      {/* 1. 두 다리 */}
      {[-0.17, 0.17].map((x, i) => (
        <mesh key={i} position={[x, -0.82, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.26, 0.72, 0.34]} />
          <meshStandardMaterial color={c(spec.pants)} roughness={0.28} transparent={transparent} opacity={opacity} />
        </mesh>
      ))}
      <mesh position={[0, -0.4, 0]}>
        <boxGeometry args={[0.62, 0.14, 0.34]} />
        <meshStandardMaterial color={c(spec.pants)} roughness={0.28} transparent={transparent} opacity={opacity} />
      </mesh>

      {/* 2. 상체 슈트 */}
      <mesh position={[0, -0.02, 0]} castShadow={!isGhost}>
        <boxGeometry args={[0.64, 0.66, 0.36]} />
        <meshStandardMaterial color={c(spec.torso)} roughness={0.26} metalness={typeId === 'hero_ironman' ? 0.5 : 0.1} transparent={transparent} opacity={opacity} />
      </mesh>

      {/* 가슴 포인트 장식 */}
      {typeId === 'hero_falcon_cap' && (
        <mesh position={[0, 0.04, 0.19]}>
          <boxGeometry args={[0.22, 0.22, 0.03]} />
          <meshStandardMaterial color="#1D4ED8" />
        </mesh>
      )}
      {typeId === 'hero_panther' && (
        // 블랙 팬서 은색 발톱 목걸이
        <mesh position={[0, 0.2, 0.19]}>
          <boxGeometry args={[0.42, 0.1, 0.03]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.7} roughness={0.2} />
        </mesh>
      )}
      {typeId === 'hero_ironman' && (
        // 아이언맨 가슴 빛나는 아크 원자로!
        <mesh position={[0, 0.05, 0.19]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.04, 16]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.9} />
        </mesh>
      )}
      {typeId === 'hero_spiderman' && (
        // 스파이더맨 가슴 거미 마크
        <mesh position={[0, 0.04, 0.19]}>
          <boxGeometry args={[0.16, 0.2, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      )}

      {/* 3. 히어로 망토 (등 뒤로 멋지게 휘날림!) */}
      {spec.cape && (
        <mesh position={[0, -0.26, -0.25]} rotation={[0.16, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.72, 1.18, 0.06]} />
          <meshStandardMaterial color={c(spec.cape)} roughness={0.45} transparent={transparent} opacity={opacity} />
        </mesh>
      )}

      {/* 팔콘 캡틴의 멋진 펼친 날개! */}
      {typeId === 'hero_falcon_cap' && (
        <group position={[0, 0.12, -0.22]}>
          <mesh position={[-0.68, 0.12, -0.05]} rotation={[0, 0.2, 0.35]} castShadow={!isGhost}>
            <boxGeometry args={[0.92, 0.38, 0.07]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.35} roughness={0.25} />
          </mesh>
          <mesh position={[0.68, 0.12, -0.05]} rotation={[0, -0.2, -0.35]} castShadow={!isGhost}>
            <boxGeometry args={[0.92, 0.38, 0.07]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.35} roughness={0.25} />
          </mesh>
        </group>
      )}

      {/* 4. 양팔 & 손 */}
      {[-0.42, 0.42].map((x, i) => (
        <group key={i} position={[x, -0.02, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.18, 0.54, 0.22]} />
            <meshStandardMaterial color={c(spec.arms)} roughness={0.28} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, -0.32, 0.04]}>
            <cylinderGeometry args={[0.09, 0.09, 0.14, 14]} />
            <meshStandardMaterial color={typeId === 'hero_ironman' ? '#FACC15' : '#1E293B'} />
          </mesh>
        </group>
      ))}

      {/* 5. 시그니처 무기 & 마법 이펙트! */}
      {/* 팔콘 캡틴 둥근 별 방패 (빨강·하양·파랑) */}
      {typeId === 'hero_falcon_cap' && (
        <group position={[0.48, -0.22, 0.28]} rotation={[0, 0.3, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.38, 0.38, 0.06, 24]} />
            <meshStandardMaterial color="#E52521" metalness={0.3} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.015]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.27, 0.27, 0.05, 22]} />
            <meshStandardMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.04, 20]} />
            <meshStandardMaterial color="#1D4ED8" />
          </mesh>
        </group>
      )}

      {/* 토르 스톰브레이커 도끼 / 묠니르 망치 */}
      {(typeId === 'hero_thor_storm' || typeId === 'hero_dual_thor') && (
        <group position={[-0.46, -0.2, 0.32]} rotation={[Math.PI / 4, 0, 0]}>
          <mesh><boxGeometry args={[0.08, 0.78, 0.08]} /><meshStandardMaterial color="#7C4A27" /></mesh>
          <mesh position={[0, 0.36, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.46, 0.26, 0.18]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.7} roughness={0.2} />
          </mesh>
        </group>
      )}
      {typeId === 'hero_dual_thor' && (
        // 오른손 묠니르 망치 추가!
        <group position={[0.46, -0.22, 0.32]} rotation={[Math.PI / 4, 0, 0]}>
          <mesh><boxGeometry args={[0.07, 0.45, 0.07]} /><meshStandardMaterial color="#7C4A27" /></mesh>
          <mesh position={[0, 0.24, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.32, 0.22, 0.2]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.65} roughness={0.2} />
          </mesh>
        </group>
      )}

      {/* 다크 워리어 거대 배틀 액스 */}
      {typeId === 'hero_dark_axe' && (
        <group position={[-0.48, -0.1, 0.32]} rotation={[0.35, 0, 0]}>
          <mesh><boxGeometry args={[0.08, 1.15, 0.08]} /><meshStandardMaterial color="#334155" /></mesh>
          <mesh position={[0.14, 0.42, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.38, 0.42, 0.08]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.75} roughness={0.2} />
          </mesh>
        </group>
      )}

      {/* 그린 매직 & 뿔투구 로키의 빛나는 초록 마법 에너지! */}
      {(typeId === 'hero_magic_doom' || typeId === 'hero_loki') && (
        <>
          <mesh position={[-0.5, -0.25, 0.26]}>
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshStandardMaterial color="#22C55E" emissive="#4ADE80" emissiveIntensity={0.85} transparent opacity={0.78} />
          </mesh>
          <mesh position={[0.5, -0.25, 0.26]}>
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshStandardMaterial color="#22C55E" emissive="#4ADE80" emissiveIntensity={0.85} transparent opacity={0.78} />
          </mesh>
        </>
      )}

      {/* 6. 머리 & 마스크 / 헬멧 */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.12, 14]} />
        <meshStandardMaterial color={c(spec.head)} />
      </mesh>
      <group position={[0, 0.62, 0]}>
        <mesh castShadow={!isGhost}>
          <cylinderGeometry args={[0.27, 0.27, 0.44, 22]} />
          <meshStandardMaterial color={c(spec.head)} roughness={0.24} metalness={typeId === 'hero_ironman' || typeId === 'hero_doom' ? 0.55 : 0.05} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 아이언맨 황금 마스크 + 빛나는 눈 */}
        {typeId === 'hero_ironman' && (
          <>
            <mesh position={[0, 0, 0.18]}><boxGeometry args={[0.34, 0.36, 0.16]} /><meshStandardMaterial color="#FACC15" metalness={0.65} roughness={0.2} /></mesh>
            <mesh position={[-0.09, 0.05, 0.27]}><boxGeometry args={[0.11, 0.05, 0.02]} /><meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.9} /></mesh>
            <mesh position={[0.09, 0.05, 0.27]}><boxGeometry args={[0.11, 0.05, 0.02]} /><meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.9} /></mesh>
          </>
        )}

        {/* 스파이더맨 커다란 하얀 눈 */}
        {typeId === 'hero_spiderman' && (
          <>
            <mesh position={[-0.1, 0.04, 0.26]} rotation={[0, 0, -0.25]}><boxGeometry args={[0.15, 0.1, 0.04]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
            <mesh position={[0.1, 0.04, 0.26]} rotation={[0, 0, 0.25]}><boxGeometry args={[0.15, 0.1, 0.04]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          </>
        )}

        {/* 블랙 팬서 은색 눈 + 고양이 귀 2개! */}
        {typeId === 'hero_panther' && (
          <>
            <mesh position={[-0.1, 0.05, 0.26]}><boxGeometry args={[0.12, 0.05, 0.03]} /><meshStandardMaterial color="#E2E8F0" /></mesh>
            <mesh position={[0.1, 0.05, 0.26]}><boxGeometry args={[0.12, 0.05, 0.03]} /><meshStandardMaterial color="#E2E8F0" /></mesh>
            <mesh position={[-0.18, 0.3, 0]}><coneGeometry args={[0.09, 0.22, 4]} /><meshStandardMaterial color="#18181B" /></mesh>
            <mesh position={[0.18, 0.3, 0]}><coneGeometry args={[0.09, 0.22, 4]} /><meshStandardMaterial color="#18181B" /></mesh>
          </>
        )}

        {/* 일반 얼굴 눈 */}
        {typeId !== 'hero_ironman' && typeId !== 'hero_spiderman' && typeId !== 'hero_panther' && (
          <>
            <mesh position={[-0.1, 0.05, 0.265]}><sphereGeometry args={[0.038, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
            <mesh position={[0.1, 0.05, 0.265]}><sphereGeometry args={[0.038, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
          </>
        )}
      </group>

      {/* 7. 히어로별 헬멧 / 후드 / 황금 뿔 투구 */}
      {typeId === 'hero_falcon_cap' && (
        // 하얀 고글 헬멧
        <mesh position={[0, 0.85, 0]}><sphereGeometry args={[0.29, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
      )}
      {(typeId === 'hero_doom' || typeId === 'hero_magic_doom') && (
        // 초록 후드
        <mesh position={[0, 0.72, -0.04]}><sphereGeometry args={[0.35, 18, 14]} /><meshStandardMaterial color={c(spec.accent)} roughness={0.4} transparent={transparent} opacity={opacity} /></mesh>
      )}
      {typeId === 'hero_thor_storm' && (
        // 파랑 번개 헬멧
        <mesh position={[0, 0.85, 0]}><sphereGeometry args={[0.3, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#1D4ED8" /></mesh>
      )}
      {typeId === 'hero_dual_thor' && (
        // 금발 머리카락
        <mesh position={[0, 0.86, -0.02]}><sphereGeometry args={[0.3, 18, 12, 0, Math.PI * 2, 0, Math.PI / 1.8]} /><meshStandardMaterial color="#D97706" /></mesh>
      )}
      {typeId === 'hero_dark_axe' && (
        // 다크 투구 뿔
        <group position={[0, 0.86, 0]}>
          <mesh><sphereGeometry args={[0.3, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#18181B" /></mesh>
          <mesh position={[-0.24, 0.16, 0]} rotation={[0, 0, 0.4]}><coneGeometry args={[0.07, 0.34, 8]} /><meshStandardMaterial color="#CBD5E1" /></mesh>
          <mesh position={[0.24, 0.16, 0]} rotation={[0, 0, -0.4]}><coneGeometry args={[0.07, 0.34, 8]} /><meshStandardMaterial color="#CBD5E1" /></mesh>
        </group>
      )}
      {typeId === 'hero_loki' && (
        // 로키의 상징! 커다란 황금 쌍뿔 투구!
        <group position={[0, 0.86, 0]}>
          <mesh><cylinderGeometry args={[0.29, 0.29, 0.14, 18]} /><meshStandardMaterial color="#FACC15" metalness={0.75} roughness={0.18} /></mesh>
          <mesh position={[-0.22, 0.3, 0.08]} rotation={[-0.2, 0, 0.32]} castShadow={!isGhost}>
            <coneGeometry args={[0.08, 0.56, 10]} />
            <meshStandardMaterial color="#FACC15" metalness={0.75} roughness={0.18} />
          </mesh>
          <mesh position={[0.22, 0.3, 0.08]} rotation={[-0.2, 0, -0.32]} castShadow={!isGhost}>
            <coneGeometry args={[0.08, 0.56, 10]} />
            <meshStandardMaterial color="#FACC15" metalness={0.75} roughness={0.18} />
          </mesh>
        </group>
      )}
    </group>
  );
};
