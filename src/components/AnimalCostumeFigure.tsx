import React from 'react';

interface AnimalCostumeFigureProps {
  typeId: string;
  isGhost?: boolean;
  isEraseHover?: boolean;
}

/**
 * 레고 미니피겨 동물 코스튬 12종(앵무새, 사자, 개구리, 악어, 달마시안, 금붕어,
 * 토끼, 공작새, 하얀 고양이, 코알라, 돌고래, 원숭이)을 귀·부리·갈기·날개·꼬리 등
 * 귀여운 동물 탈 디테일까지 3D로 입체 구현한 컴포넌트입니다.
 */
export const AnimalCostumeFigure: React.FC<AnimalCostumeFigureProps> = ({
  typeId,
  isGhost = false,
  isEraseHover = false,
}) => {
  const transparent = isGhost || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : 1;
  const c = (hex: string) => (isEraseHover ? '#FF3B30' : hex);

  const animal = (() => {
    switch (typeId) {
      case 'ani_parrot':
        return { body: '#E52521', belly: '#FACC15', hood: '#E52521', accent: '#2563EB' };
      case 'ani_lion':
        return { body: '#F59E0B', belly: '#FDE68A', hood: '#D97706', accent: '#B45309' };
      case 'ani_frog':
        return { body: '#65A30D', belly: '#BEF264', hood: '#65A30D', accent: '#4D7C0F' };
      case 'ani_croc':
        return { body: '#15803D', belly: '#86EFAC', hood: '#166534', accent: '#14532D' };
      case 'ani_dalmatian':
        return { body: '#F8FAFC', belly: '#FFFFFF', hood: '#F8FAFC', accent: '#1E293B' };
      case 'ani_goldfish':
        return { body: '#F97316', belly: '#FDBA74', hood: '#EA580C', accent: '#FACC15' };
      case 'ani_bunny':
        return { body: '#D6B17E', belly: '#FEF3C7', hood: '#D6B17E', accent: '#F472B6' };
      case 'ani_peacock':
        return { body: '#0284C7', belly: '#38BDF8', hood: '#0369A1', accent: '#10B981' };
      case 'ani_cat':
        return { body: '#FFFFFF', belly: '#FCE7F3', hood: '#FFFFFF', accent: '#F472B6' };
      case 'ani_koala':
        return { body: '#94A3B8', belly: '#E2E8F0', hood: '#94A3B8', accent: '#334155' };
      case 'ani_dolphin':
        return { body: '#38BDF8', belly: '#E0F2FE', hood: '#0EA5E9', accent: '#0284C7' };
      case 'ani_monkey':
      default:
        return { body: '#7C4A27', belly: '#D6B17E', hood: '#7C4A27', accent: '#FACC15' };
    }
  })();

  return (
    <group>
      {/* 1. 두 다리 */}
      {[-0.17, 0.17].map((x, i) => (
        <mesh key={i} position={[x, -0.82, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.26, 0.72, 0.34]} />
          <meshStandardMaterial color={c(animal.body)} roughness={0.32} transparent={transparent} opacity={opacity} />
        </mesh>
      ))}
      <mesh position={[0, -0.4, 0]}>
        <boxGeometry args={[0.62, 0.14, 0.34]} />
        <meshStandardMaterial color={c(animal.body)} roughness={0.32} transparent={transparent} opacity={opacity} />
      </mesh>

      {/* 2. 동물 코스튬 몸통 & 배 무늬 */}
      <mesh position={[0, -0.02, 0]} castShadow={!isGhost}>
        <boxGeometry args={[0.64, 0.66, 0.38]} />
        <meshStandardMaterial color={c(animal.body)} roughness={0.3} transparent={transparent} opacity={opacity} />
      </mesh>
      <mesh position={[0, -0.05, 0.2]}>
        <boxGeometry args={[0.38, 0.44, 0.03]} />
        <meshStandardMaterial color={c(animal.belly)} roughness={0.35} transparent={transparent} opacity={opacity} />
      </mesh>

      {/* 달마시안 점박이 무늬 */}
      {typeId === 'ani_dalmatian' && (
        <>
          <mesh position={[-0.16, 0.12, 0.21]}><sphereGeometry args={[0.06, 8, 8]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0.14, -0.1, 0.21]}><sphereGeometry args={[0.07, 8, 8]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[-0.1, -0.2, 0.21]}><sphereGeometry args={[0.05, 8, 8]} /><meshStandardMaterial color="#111827" /></mesh>
        </>
      )}

      {/* 공작새 화려한 등 부채 꼬리 깃털! */}
      {typeId === 'ani_peacock' && (
        <group position={[0, 0.18, -0.26]}>
          {[-0.5, -0.25, 0, 0.25, 0.5].map((ang, i) => (
            <group key={i} rotation={[0, 0, ang]}>
              <mesh position={[0, 0.34, 0]} castShadow={!isGhost}>
                <boxGeometry args={[0.16, 0.72, 0.06]} />
                <meshStandardMaterial color="#10B981" />
              </mesh>
              <mesh position={[0, 0.62, 0.03]}>
                <sphereGeometry args={[0.07, 10, 10]} />
                <meshStandardMaterial color="#FACC15" />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* 앵무새 알록달록 날개 / 금붕어·돌고래 지느러미 / 악어·사자 꼬리 */}
      {typeId === 'ani_parrot' && (
        <>
          <mesh position={[-0.46, 0.02, -0.05]} rotation={[0, 0, 0.3]}><boxGeometry args={[0.16, 0.52, 0.28]} /><meshStandardMaterial color="#2563EB" /></mesh>
          <mesh position={[0.46, 0.02, -0.05]} rotation={[0, 0, -0.3]}><boxGeometry args={[0.16, 0.52, 0.28]} /><meshStandardMaterial color="#2563EB" /></mesh>
        </>
      )}
      {(typeId === 'ani_croc' || typeId === 'ani_lion' || typeId === 'ani_dolphin') && (
        <mesh position={[0, -0.36, -0.36]} rotation={[0.45, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.2, 0.2, 0.52]} />
          <meshStandardMaterial color={c(animal.body)} />
        </mesh>
      )}

      {/* 3. 양팔 & 손 (원숭이는 손에 노란 바나나!) */}
      {[-0.42, 0.42].map((x, i) => (
        <group key={i} position={[x, -0.02, 0]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.18, 0.54, 0.22]} />
            <meshStandardMaterial color={c(animal.body)} roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, -0.32, 0.04]}>
            <cylinderGeometry args={[0.09, 0.09, 0.14, 14]} />
            <meshStandardMaterial color="#FFD54F" />
          </mesh>
        </group>
      ))}
      {typeId === 'ani_monkey' && (
        <mesh position={[0.46, -0.26, 0.24]} rotation={[0.4, 0, 0.3]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.06, 0.08, 0.42, 10]} />
          <meshStandardMaterial color="#FACC15" />
        </mesh>
      )}

      {/* 4. 귀여운 노란 레고 얼굴 & 동물 탈 후드 */}
      <group position={[0, 0.62, 0]}>
        {/* 안에 들어있는 귀여운 레고 얼굴 */}
        <mesh castShadow={!isGhost}>
          <cylinderGeometry args={[0.26, 0.26, 0.42, 20]} />
          <meshStandardMaterial color="#FFD54F" roughness={0.22} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[-0.09, 0.04, 0.26]}><sphereGeometry args={[0.036, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
        <mesh position={[0.09, 0.04, 0.26]}><sphereGeometry args={[0.036, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
        <mesh position={[0, -0.07, 0.26]}><boxGeometry args={[0.14, 0.032, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>

        {/* 얼굴을 감싸는 둥근 동물 탈 후드 (뒤·위·옆) */}
        <mesh position={[0, 0.04, -0.06]} castShadow={!isGhost}>
          <sphereGeometry args={[0.35, 20, 16]} />
          <meshStandardMaterial color={c(animal.hood)} roughness={0.32} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* --- 동물별 특징적인 3D 귀 / 부리 / 갈기 / 주둥이! --- */}
        {typeId === 'ani_bunny' && (
          // 길쭉한 토끼 귀 2개!
          <>
            <mesh position={[-0.14, 0.56, -0.04]} rotation={[0, 0, 0.12]} castShadow={!isGhost}>
              <boxGeometry args={[0.14, 0.56, 0.12]} />
              <meshStandardMaterial color={c(animal.hood)} />
            </mesh>
            <mesh position={[0.14, 0.56, -0.04]} rotation={[0, 0, -0.12]} castShadow={!isGhost}>
              <boxGeometry args={[0.14, 0.56, 0.12]} />
              <meshStandardMaterial color={c(animal.hood)} />
            </mesh>
          </>
        )}

        {typeId === 'ani_cat' && (
          // 뾰족한 고양이 귀 2개!
          <>
            <mesh position={[-0.2, 0.36, -0.04]}><coneGeometry args={[0.11, 0.24, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
            <mesh position={[0.2, 0.36, -0.04]}><coneGeometry args={[0.11, 0.24, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          </>
        )}

        {(typeId === 'ani_koala' || typeId === 'ani_monkey') && (
          // 둥글고 큰 코알라/원숭이 귀 2개!
          <>
            <mesh position={[-0.36, 0.12, -0.04]}><sphereGeometry args={[0.16, 14, 14]} /><meshStandardMaterial color={c(animal.hood)} /></mesh>
            <mesh position={[0.36, 0.12, -0.04]}><sphereGeometry args={[0.16, 14, 14]} /><meshStandardMaterial color={c(animal.hood)} /></mesh>
          </>
        )}

        {typeId === 'ani_dalmatian' && (
          // 양옆으로 처진 강아지 귀 2개!
          <>
            <mesh position={[-0.36, -0.04, 0]} rotation={[0, 0, 0.25]}><boxGeometry args={[0.12, 0.34, 0.18]} /><meshStandardMaterial color="#1E293B" /></mesh>
            <mesh position={[0.36, -0.04, 0]} rotation={[0, 0, -0.25]}><boxGeometry args={[0.12, 0.34, 0.18]} /><meshStandardMaterial color="#1E293B" /></mesh>
          </>
        )}

        {typeId === 'ani_lion' && (
          // 풍성한 사자 갈기 테두리!
          <mesh position={[0, 0.04, -0.06]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.36, 0.12, 10, 18]} />
            <meshStandardMaterial color="#B45309" roughness={0.45} />
          </mesh>
        )}

        {typeId === 'ani_frog' && (
          // 머리 위 볼록한 개구리 눈 2개!
          <>
            <mesh position={[-0.18, 0.36, 0.08]}><sphereGeometry args={[0.12, 14, 14]} /><meshStandardMaterial color="#65A30D" /></mesh>
            <mesh position={[0.18, 0.36, 0.08]}><sphereGeometry args={[0.12, 14, 14]} /><meshStandardMaterial color="#65A30D" /></mesh>
            <mesh position={[-0.18, 0.36, 0.18]}><sphereGeometry args={[0.05, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
            <mesh position={[0.18, 0.36, 0.18]}><sphereGeometry args={[0.05, 10, 10]} /><meshStandardMaterial color="#111827" /></mesh>
          </>
        )}

        {typeId === 'ani_croc' && (
          // 머리 위 길쭉한 악어 주둥이!
          <mesh position={[0, 0.3, 0.24]} castShadow={!isGhost}>
            <boxGeometry args={[0.34, 0.18, 0.42]} />
            <meshStandardMaterial color="#15803D" />
          </mesh>
        )}

        {(typeId === 'ani_parrot' || typeId === 'ani_peacock') && (
          // 귀여운 노란 새 부리!
          <mesh position={[0, 0.3, 0.24]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.12, 0.26, 8]} />
            <meshStandardMaterial color="#FACC15" />
          </mesh>
        )}

        {(typeId === 'ani_goldfish' || typeId === 'ani_dolphin') && (
          // 머리 위 뾰족한 등지느러미!
          <mesh position={[0, 0.42, -0.06]} rotation={[-0.35, 0, 0]}>
            <coneGeometry args={[0.12, 0.32, 4]} />
            <meshStandardMaterial color={c(animal.hood)} />
          </mesh>
        )}
      </group>
    </group>
  );
};
