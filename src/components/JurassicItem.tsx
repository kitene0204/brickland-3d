import React from 'react';

interface JurassicItemProps {
  typeId: string;
  isGhost?: boolean;
  isEraseHover?: boolean;
}

/**
 * 레고 쥬라기 월드 도미니언 (76949·76956·76950·브라키오·벨로시랩터 등 14종) 전용 3D 컴포넌트
 * 공룡 7종(기가노토·테리지노·티렉스·트리케라톱스·블루·딜로포·브라키오),
 * 인물 4종(오웬·클레어·그랜트·카일라),
 * 바이오신 헬기, 쥬라기 버기카, 공룡 알 부화기(호박·로봇팔 포함)를 입체적으로 그립니다.
 */
export const JurassicItem: React.FC<JurassicItemProps> = ({
  typeId,
  isGhost = false,
  isEraseHover = false,
}) => {
  const transparent = isGhost || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : 1;
  const c = (hex: string) => (isEraseHover ? '#FF3B30' : hex);

  // --------------------------------------------------------------------------
  // 1. 기가노토사우루스 (76949 메인 보스 육식공룡: 2×5, 높이 6 / halfH=1.2)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_giganotosaurus') {
    const olive = c('#4D7C0F');
    const stripe = c('#374151');
    const belly = c('#A3B18A');
    return (
      <group>
        {/* 굵은 뒷다리 2개 (발바닥 -1.2 정확히 밀착!) */}
        {[-0.46, 0.46].map((lx, i) => (
          <group key={i} position={[lx, -0.84, -0.15]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.38, 0.72, 0.54]} />
              <meshStandardMaterial color={olive} roughness={0.42} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.31, 0.22]} castShadow={!isGhost}>
              <boxGeometry args={[0.42, 0.1, 0.3]} />
              <meshStandardMaterial color={stripe} roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* 거대한 육식공룡 몸통 + 배 + 등 지느러미 돌기 6개 */}
        <mesh position={[0, -0.08, -0.15]} rotation={[-0.12, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.96, 0.88, 1.85]} />
          <meshStandardMaterial color={olive} roughness={0.42} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.42, -0.1]}>
          <boxGeometry args={[0.78, 0.24, 1.65]} />
          <meshStandardMaterial color={belly} roughness={0.45} transparent={transparent} opacity={opacity} />
        </mesh>
        {[-0.8, -0.45, -0.1, 0.25, 0.58, 0.9].map((sz, i) => (
          <mesh key={i} position={[0, 0.44, sz]} castShadow={!isGhost}>
            <coneGeometry args={[0.12, 0.26, 4]} />
            <meshStandardMaterial color={stripe} roughness={0.45} />
          </mesh>
        ))}

        {/* 짧은 앞팔 2개 */}
        {[-0.5, 0.5].map((ax, i) => (
          <mesh key={i} position={[ax, -0.18, 0.68]} rotation={[0.5, 0, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.16, 0.42, 0.18]} />
            <meshStandardMaterial color={olive} />
          </mesh>
        ))}

        {/* 목 + 거대한 입 벌린 턱 + 하얀 이빨 + 노란 눈 */}
        <mesh position={[0, 0.38, 0.92]} rotation={[0.42, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.64, 0.72, 0.64]} />
          <meshStandardMaterial color={olive} transparent={transparent} opacity={opacity} />
        </mesh>
        <group position={[0, 0.74, 1.52]}>
          {/* 윗머리 + 콧등 돌기 */}
          <mesh position={[0, 0.1, 0.1]} castShadow={!isGhost}>
            <boxGeometry args={[0.76, 0.42, 1.05]} />
            <meshStandardMaterial color={stripe} roughness={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 벌린 아랫턱 */}
          <mesh position={[0, -0.22, 0.15]} rotation={[0.25, 0, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.62, 0.2, 0.95]} />
            <meshStandardMaterial color={olive} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 날카로운 하얀 이빨 4개 */}
          {[-0.22, 0.22].map((tx, i) => (
            <React.Fragment key={i}>
              <mesh position={[tx, -0.1, 0.46]}><coneGeometry args={[0.05, 0.14, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
              <mesh position={[tx, -0.1, 0.22]}><coneGeometry args={[0.05, 0.14, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
            </React.Fragment>
          ))}
          {/* 노란 육식공룡 눈 */}
          <mesh position={[-0.39, 0.16, 0.12]}><boxGeometry args={[0.04, 0.12, 0.14]} /><meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={0.4} /></mesh>
          <mesh position={[0.39, 0.16, 0.12]}><boxGeometry args={[0.04, 0.12, 0.14]} /><meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={0.4} /></mesh>
        </group>

        {/* 길고 묵직한 꼬리 */}
        <mesh position={[0, -0.02, -1.55]} rotation={[0.14, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.46, 0.42, 1.45]} />
          <meshStandardMaterial color={olive} transparent={transparent} opacity={opacity} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 2. 테리지노사우루스 (76949 시그니처 긴 앞발톱 공룡: 2×4, 높이 6 / halfH=1.2)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_therizinosaurus') {
    const feather = c('#57534E');
    const bodyGray = c('#78716C');
    const belly = c('#E6C280');
    const clawCol = c('#FDE68A');
    return (
      <group>
        {/* 두 다리 (발바닥 -1.2 밀착!) */}
        {[-0.44, 0.44].map((lx, i) => (
          <group key={i} position={[lx, -0.84, -0.1]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.36, 0.72, 0.46]} />
              <meshStandardMaterial color={feather} roughness={0.5} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.31, 0.18]}>
              <boxGeometry args={[0.4, 0.1, 0.28]} />
              <meshStandardMaterial color={bodyGray} />
            </mesh>
          </group>
        ))}

        {/* 깃털 몸통 + 베이지 배 */}
        <mesh position={[0, -0.06, -0.1]} rotation={[-0.25, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.96, 0.92, 1.38]} />
          <meshStandardMaterial color={feather} roughness={0.6} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.18, 0.42]} rotation={[-0.25, 0, 0]}>
          <boxGeometry args={[0.72, 0.64, 0.34]} />
          <meshStandardMaterial color={belly} roughness={0.5} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 양팔 + 테리지노사우루스 시그니처! 거대한 3가닥 긴 앞발톱!! */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.56, 0.04, 0.48]} rotation={[0.45, 0, side * -0.12]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.24, 0.58, 0.26]} />
              <meshStandardMaterial color={bodyGray} />
            </mesh>
            {/* 3개의 초장형 낫 발톱 */}
            {[-0.08, 0, 0.08].map((cz, ci) => (
              <mesh key={ci} position={[0, -0.48, cz + 0.16]} rotation={[1.1, 0, 0]} castShadow={!isGhost}>
                <coneGeometry args={[0.04, 0.68, 5]} />
                <meshStandardMaterial color={clawCol} roughness={0.28} />
              </mesh>
            ))}
          </group>
        ))}

        {/* 긴 목 + 부리 달린 깃털 머리 + 주황 눈 */}
        <mesh position={[0, 0.54, 0.48]} rotation={[0.28, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.46, 0.72, 0.46]} />
          <meshStandardMaterial color={bodyGray} transparent={transparent} opacity={opacity} />
        </mesh>
        <group position={[0, 0.96, 0.84]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.52, 0.4, 0.62]} />
            <meshStandardMaterial color={feather} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 베이지색 부리 */}
          <mesh position={[0, -0.06, 0.4]} castShadow={!isGhost}>
            <boxGeometry args={[0.32, 0.22, 0.34]} />
            <meshStandardMaterial color={belly} />
          </mesh>
          {/* 머리 위 깃털 볏 */}
          <mesh position={[0, 0.26, -0.05]} rotation={[-0.3, 0, 0]}>
            <boxGeometry args={[0.16, 0.22, 0.38]} />
            <meshStandardMaterial color="#DC2626" />
          </mesh>
          <mesh position={[-0.27, 0.06, 0.08]}><boxGeometry args={[0.04, 0.1, 0.12]} /><meshStandardMaterial color="#F97316" /></mesh>
          <mesh position={[0.27, 0.06, 0.08]}><boxGeometry args={[0.04, 0.1, 0.12]} /><meshStandardMaterial color="#F97316" /></mesh>
        </group>

        {/* 뒤쪽 꼬리 */}
        <mesh position={[0, -0.1, -1.1]} rotation={[0.1, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.42, 0.38, 0.95]} />
          <meshStandardMaterial color={feather} transparent={transparent} opacity={opacity} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 3. 티라노사우루스 T-Rex (76956 클래식 갈색 T-Rex: 2×5, 높이 6 / halfH=1.2)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_trex') {
    const brown = c('#7C4A27');
    const tan = c('#C28E5C');
    return (
      <group>
        {[-0.46, 0.46].map((lx, i) => (
          <group key={i} position={[lx, -0.84, -0.15]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.38, 0.72, 0.52]} />
              <meshStandardMaterial color={brown} roughness={0.45} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.31, 0.2]}>
              <boxGeometry args={[0.42, 0.1, 0.3]} />
              <meshStandardMaterial color={brown} />
            </mesh>
          </group>
        ))}

        <mesh position={[0, -0.08, -0.15]} rotation={[-0.1, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.96, 0.88, 1.82]} />
          <meshStandardMaterial color={brown} roughness={0.45} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.4, -0.1]}>
          <boxGeometry args={[0.78, 0.24, 1.62]} />
          <meshStandardMaterial color={tan} roughness={0.5} />
        </mesh>

        {/* T-Rex 특유의 귀여운 짧은 두 팔 */}
        {[-0.5, 0.5].map((ax, i) => (
          <mesh key={i} position={[ax, -0.16, 0.66]} rotation={[0.6, 0, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.14, 0.34, 0.16]} />
            <meshStandardMaterial color={brown} />
          </mesh>
        ))}

        <mesh position={[0, 0.38, 0.92]} rotation={[0.38, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.64, 0.7, 0.62]} />
          <meshStandardMaterial color={brown} transparent={transparent} opacity={opacity} />
        </mesh>
        <group position={[0, 0.74, 1.52]}>
          <mesh position={[0, 0.1, 0.1]} castShadow={!isGhost}>
            <boxGeometry args={[0.78, 0.44, 1.05]} />
            <meshStandardMaterial color={brown} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, -0.22, 0.14]} rotation={[0.24, 0, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.64, 0.2, 0.94]} />
            <meshStandardMaterial color={tan} />
          </mesh>
          {[-0.22, 0.22].map((tx, i) => (
            <mesh key={i} position={[tx, -0.1, 0.44]}><coneGeometry args={[0.05, 0.14, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          ))}
          <mesh position={[-0.4, 0.16, 0.1]}><boxGeometry args={[0.04, 0.12, 0.14]} /><meshStandardMaterial color="#FACC15" /></mesh>
          <mesh position={[0.4, 0.16, 0.1]}><boxGeometry args={[0.04, 0.12, 0.14]} /><meshStandardMaterial color="#FACC15" /></mesh>
        </group>

        <mesh position={[0, -0.02, -1.55]} rotation={[0.12, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.46, 0.4, 1.4]} />
          <meshStandardMaterial color={brown} transparent={transparent} opacity={opacity} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 4. 트리케라톱스 (76950 3뿔 초식공룡: 2×4, 높이 4 / halfH=0.8)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_triceratops') {
    const triBody = c('#65A30D');
    const frillCol = c('#4D7C0F');
    return (
      <group>
        {/* 튼튼한 4다리 (발바닥 -0.8 밀착!) */}
        {[
          [-0.44, 0.48],
          [0.44, 0.48],
          [-0.44, -0.52],
          [0.44, -0.52],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, -0.52, lz]} castShadow={!isGhost}>
            <boxGeometry args={[0.34, 0.56, 0.36]} />
            <meshStandardMaterial color={triBody} roughness={0.45} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}

        {/* 몸통 */}
        <mesh position={[0, -0.02, -0.05]} castShadow={!isGhost}>
          <boxGeometry args={[1.05, 0.72, 1.55]} />
          <meshStandardMaterial color={triBody} roughness={0.42} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 넓은 목 프릴 방패 */}
        <mesh position={[0, 0.36, 0.82]} rotation={[-0.3, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.28, 0.96, 0.16]} />
          <meshStandardMaterial color={frillCol} roughness={0.4} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 주둥이 & 3개의 하얀 뿔! */}
        <group position={[0, 0.1, 1.15]}>
          <mesh castShadow={!isGhost}>
            <boxGeometry args={[0.72, 0.52, 0.72]} />
            <meshStandardMaterial color={triBody} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 이마 긴 뿔 2개 */}
          <mesh position={[-0.22, 0.36, 0.36]} rotation={[1.0, 0, 0]} castShadow={!isGhost}>
            <coneGeometry args={[0.08, 0.58, 8]} />
            <meshStandardMaterial color="#FEF9C3" />
          </mesh>
          <mesh position={[0.22, 0.36, 0.36]} rotation={[1.0, 0, 0]} castShadow={!isGhost}>
            <coneGeometry args={[0.08, 0.58, 8]} />
            <meshStandardMaterial color="#FEF9C3" />
          </mesh>
          {/* 코뿔 1개 */}
          <mesh position={[0, 0.18, 0.42]} rotation={[0.7, 0, 0]} castShadow={!isGhost}>
            <coneGeometry args={[0.06, 0.3, 8]} />
            <meshStandardMaterial color="#FEF9C3" />
          </mesh>
        </group>

        {/* 꼬리 */}
        <mesh position={[0, -0.02, -1.18]} rotation={[0.1, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.38, 0.32, 0.88]} />
          <meshStandardMaterial color={triBody} transparent={transparent} opacity={opacity} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 5. 벨로시랩터 블루 (회색 + 시그니처 파란 줄무늬: 1×3, 높이 4 / halfH=0.8)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_raptor_blue') {
    const slate = c('#64748B');
    const blueStripe = c('#29B6F6');
    return (
      <group>
        {/* 두 다리 (발바닥 -0.8 밀착!) */}
        {[-0.22, 0.22].map((lx, i) => (
          <mesh key={i} position={[lx, -0.5, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.18, 0.6, 0.28]} />
            <meshStandardMaterial color={slate} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        {/* 몸통 + 양옆 블루 줄무늬! */}
        <mesh position={[0, -0.04, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.48, 0.48, 0.96]} />
          <meshStandardMaterial color={slate} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[-0.25, 0.04, 0]}>
          <boxGeometry args={[0.03, 0.14, 0.92]} />
          <meshStandardMaterial color={blueStripe} />
        </mesh>
        <mesh position={[0.25, 0.04, 0]}>
          <boxGeometry args={[0.03, 0.14, 0.92]} />
          <meshStandardMaterial color={blueStripe} />
        </mesh>
        {/* 목 & 날카로운 랩터 머리 */}
        <mesh position={[0, 0.28, 0.56]} rotation={[0.45, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.32, 0.42, 0.34]} />
          <meshStandardMaterial color={slate} />
        </mesh>
        <mesh position={[0, 0.5, 0.92]} castShadow={!isGhost}>
          <boxGeometry args={[0.36, 0.3, 0.64]} />
          <meshStandardMaterial color={slate} />
        </mesh>
        <mesh position={[0, 0.54, 0.88]}>
          <boxGeometry args={[0.38, 0.08, 0.42]} />
          <meshStandardMaterial color={blueStripe} />
        </mesh>
        {/* 긴 꼬리 */}
        <mesh position={[0, 0.02, -0.88]} castShadow={!isGhost}>
          <boxGeometry args={[0.24, 0.22, 0.9]} />
          <meshStandardMaterial color={slate} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 6. 딜로포사우루스 (독 목깃 프릴 + 2개 붉은 볏: 1×3, 높이 4 / halfH=0.8)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_dilophosaurus') {
    const green = c('#16A34A');
    return (
      <group>
        {[-0.22, 0.22].map((lx, i) => (
          <mesh key={i} position={[lx, -0.5, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.18, 0.6, 0.26]} />
            <meshStandardMaterial color={green} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}
        <mesh position={[0, -0.04, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.46, 0.46, 0.92]} />
          <meshStandardMaterial color={green} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, 0.28, 0.54]} rotation={[0.4, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.3, 0.42, 0.32]} />
          <meshStandardMaterial color={green} />
        </mesh>
        {/* 화려하게 펼친 빨강·노랑 독 목깃 프릴!! */}
        <mesh position={[0, 0.48, 0.62]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.56, 0.56, 0.08, 12]} />
          <meshStandardMaterial color="#E3000B" />
        </mesh>
        <mesh position={[0, 0.48, 0.65]}>
          <cylinderGeometry args={[0.42, 0.42, 0.09, 12]} />
          <meshStandardMaterial color="#FFD502" />
        </mesh>
        {/* 머리 & 2개의 붉은 볏 */}
        <mesh position={[0, 0.5, 0.88]} castShadow={!isGhost}>
          <boxGeometry args={[0.34, 0.28, 0.58]} />
          <meshStandardMaterial color={green} />
        </mesh>
        {[-0.09, 0.09].map((cx, i) => (
          <mesh key={i} position={[cx, 0.72, 0.86]}><boxGeometry args={[0.05, 0.18, 0.44]} /><meshStandardMaterial color="#E3000B" /></mesh>
        ))}
        <mesh position={[0, 0.02, -0.84]} castShadow={!isGhost}>
          <boxGeometry args={[0.22, 0.2, 0.86]} />
          <meshStandardMaterial color={green} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 7. 브라키오사우루스 (초거대 긴 목 공룡: 2×4, 높이 9 / worldHeight=3.6, halfH=1.8)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_brachiosaurus') {
    const brCol = c('#84A98C');
    const brDark = c('#52796F');
    return (
      <group>
        {/* 4개의 높은 기둥 다리 (발바닥 -1.8 밀착!) */}
        {[
          [-0.44, 0.55],
          [0.44, 0.55],
          [-0.44, -0.58],
          [0.44, -0.58],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, -1.1, lz]} castShadow={!isGhost}>
            <boxGeometry args={[0.36, 1.4, 0.38]} />
            <meshStandardMaterial color={brCol} roughness={0.45} transparent={transparent} opacity={opacity} />
          </mesh>
        ))}

        {/* 앞쪽이 높은 대형 초식공룡 몸통 */}
        <mesh position={[0, -0.2, -0.05]} rotation={[-0.18, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.05, 0.88, 1.65]} />
          <meshStandardMaterial color={brCol} roughness={0.45} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 하늘로 길게 뻗은 목! */}
        <mesh position={[0, 0.85, 0.88]} rotation={[0.22, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.44, 1.58, 0.44]} />
          <meshStandardMaterial color={brCol} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 작은 돔 머리 */}
        <group position={[0, 1.64, 1.18]}>
          <mesh castShadow={!isGhost}><boxGeometry args={[0.48, 0.36, 0.62]} /><meshStandardMaterial color={brDark} /></mesh>
          <mesh position={[0, 0.22, 0]}><boxGeometry args={[0.24, 0.14, 0.32]} /><meshStandardMaterial color={brCol} /></mesh>
        </group>
        {/* 긴 꼬리 */}
        <mesh position={[0, -0.35, -1.25]} rotation={[0.15, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.38, 0.34, 1.1]} />
          <meshStandardMaterial color={brCol} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 8. 바이오신 헬리콥터 (76949 흰색·검정 덕티드 팬 헬기: 3×5, 높이 5 / halfH=1.0)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_biosyn_heli') {
    const white = c('#F8FAFC');
    const dark = c('#1E293B');
    return (
      <group>
        {/* 착륙 스키드 2개 (바닥 -1.0 밀착!) */}
        {[-0.65, 0.65].map((sx, i) => (
          <mesh key={i} position={[sx, -0.92, 0.1]} castShadow={!isGhost}>
            <boxGeometry args={[0.14, 0.16, 2.2]} />
            <meshStandardMaterial color={dark} />
          </mesh>
        ))}
        {/* 흰색 헬기 동체 + 투명 하늘색 캐노피 */}
        <mesh position={[0, -0.35, -0.15]} castShadow={!isGhost}>
          <boxGeometry args={[1.25, 0.85, 2.1]} />
          <meshStandardMaterial color={white} roughness={0.28} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.25, 1.15]} castShadow={!isGhost}>
          <boxGeometry args={[1.1, 0.68, 0.78]} />
          <meshStandardMaterial color="#7CE8FF" transparent opacity={0.62} roughness={0.08} />
        </mesh>
        {/* 꼬리 붐 & 수직 꼬리 날개 */}
        <mesh position={[0, -0.2, -1.65]} castShadow={!isGhost}>
          <boxGeometry args={[0.36, 0.36, 1.35]} />
          <meshStandardMaterial color={white} />
        </mesh>
        <mesh position={[0, 0.2, -2.18]} castShadow={!isGhost}>
          <boxGeometry args={[0.12, 0.72, 0.45]} />
          <meshStandardMaterial color={dark} />
        </mesh>
        {/* 좌우 원형 덕티드 팬 프로펠러 (76949 바이오신 헬기 시그니처!) */}
        {[-1.02, 1.02].map((fx, i) => (
          <group key={i} position={[fx, 0.1, -0.1]}>
            <mesh castShadow={!isGhost}><cylinderGeometry args={[0.42, 0.42, 0.24, 18]} /><meshStandardMaterial color={dark} /></mesh>
            <mesh><boxGeometry args={[0.68, 0.06, 0.14]} /><meshStandardMaterial color="#94A3B8" /></mesh>
          </group>
        ))}
        {/* 상단 4엽 메인 로터 */}
        <mesh position={[0, 0.42, -0.1]}><cylinderGeometry args={[0.16, 0.18, 0.65, 12]} /><meshStandardMaterial color={dark} /></mesh>
        <mesh position={[0, 0.72, -0.1]} castShadow={!isGhost}><boxGeometry args={[2.8, 0.08, 0.26]} /><meshStandardMaterial color={dark} /></mesh>
        <mesh position={[0, 0.72, -0.1]} castShadow={!isGhost}><boxGeometry args={[0.26, 0.08, 2.8]} /><meshStandardMaterial color={dark} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 9. 쥬라기 버기카 (76949 오프로드 롤케이지 차량: 2×3, 높이 3 / halfH=0.6)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_buggy') {
    const body = c('#64748B');
    const accent = c('#FFD502');
    return (
      <group>
        {/* 4개 오프로드 바퀴 (바닥 -0.6 밀착: wheelR=0.38, y=-0.22) */}
        {[
          [-0.78, 0.72],
          [0.78, 0.72],
          [-0.78, -0.72],
          [0.78, -0.72],
        ].map(([wx, wz], i) => (
          <mesh key={i} position={[wx, -0.22, wz]} rotation={[0, 0, Math.PI / 2]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.38, 0.38, 0.28, 18]} />
            <meshStandardMaterial color="#18181B" roughness={0.75} />
          </mesh>
        ))}
        {/* 차체 + 노란 포인트 + 롤케이지 */}
        <mesh position={[0, -0.16, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.3, 0.42, 2.35]} />
          <meshStandardMaterial color={body} roughness={0.35} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, 0.08, 0.92]}><boxGeometry args={[1.25, 0.16, 0.32]} /><meshStandardMaterial color={accent} /></mesh>
        <mesh position={[0, 0.32, -0.1]} castShadow={!isGhost}>
          <boxGeometry args={[1.15, 0.52, 1.15]} />
          <meshStandardMaterial color="#1E293B" wireframe />
        </mesh>
        {/* 앞 라이트 */}
        {[-0.4, 0.4].map((lx, i) => (
          <mesh key={i} position={[lx, -0.08, 1.18]}><sphereGeometry args={[0.1, 10, 10]} /><meshStandardMaterial color="#FEF08A" emissive="#FFD502" emissiveIntensity={0.85} /></mesh>
        ))}
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 10. 공룡 알 부화기 · 호박 전시대 (76949 실험실 핵심 소품: 2×2, 높이 4 / halfH=0.8)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_incubator') {
    return (
      <group>
        {/* 흰색 유전학 실험실 테이블 (바닥 -0.8 밀착!) */}
        <mesh position={[0, -0.56, 0]} castShadow={!isGhost} receiveShadow={!isGhost}>
          <boxGeometry args={[1.82, 0.48, 1.82]} />
          <meshStandardMaterial color={c('#F8FAFC')} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 투명 인큐베이터 유리 돔 */}
        <mesh position={[-0.25, -0.05, 0]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.56, 0.56, 0.62, 18]} />
          <meshStandardMaterial color="#BAE6FD" transparent opacity={0.45} roughness={0.08} />
        </mesh>
        {/* 유리 돔 속 귀여운 공룡 알 2개! */}
        <mesh position={[-0.38, -0.16, 0.12]} scale={[1, 1.35, 1]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial color="#FEF3C7" roughness={0.3} />
        </mesh>
        <mesh position={[-0.12, -0.16, -0.1]} scale={[1, 1.35, 1]}>
          <sphereGeometry args={[0.17, 12, 12]} />
          <meshStandardMaterial color="#FDE68A" roughness={0.3} />
        </mesh>
        {/* 옆에 전시된 황금 호박(Amber) 보석 & 로봇 팔 */}
        <mesh position={[0.52, -0.08, 0.35]} castShadow={!isGhost}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial color="#F59E0B" emissive="#D97706" emissiveIntensity={0.55} transparent opacity={0.88} />
        </mesh>
        <mesh position={[0.5, 0.15, -0.35]} rotation={[0.4, 0, -0.3]} castShadow={!isGhost}>
          <boxGeometry args={[0.12, 0.85, 0.12]} />
          <meshStandardMaterial color="#475569" metalness={0.6} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 10-2. 스피노사우루스 (76976: 진갈색 + 노란 줄무늬 거대한 등 돛! 2×5, 높이 7 / halfH=1.4)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_spinosaurus') {
    const bodyCol = c('#5C3A21');
    const darkCol = c('#3B2314');
    const sailStripe = c('#FACC15');
    return (
      <group>
        {/* 굵은 뒷다리 2개 (발바닥 -1.4 정확히 밀착!) */}
        {[-0.46, 0.46].map((lx, i) => (
          <group key={i} position={[lx, -1.0, -0.15]}>
            <mesh castShadow={!isGhost}>
              <boxGeometry args={[0.38, 0.8, 0.54]} />
              <meshStandardMaterial color={bodyCol} roughness={0.44} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.35, 0.22]}>
              <boxGeometry args={[0.42, 0.1, 0.3]} />
              <meshStandardMaterial color={darkCol} />
            </mesh>
          </group>
        ))}

        {/* 거대한 몸통 + 노란 줄무늬 대형 등 돛(Sail)!! */}
        <mesh position={[0, -0.22, -0.15]} rotation={[-0.08, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.96, 0.82, 1.88]} />
          <meshStandardMaterial color={bodyCol} roughness={0.44} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 반원형 돛 메인 */}
        <mesh position={[0, 0.36, -0.12]} rotation={[0, 0, Math.PI / 2]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.92, 0.92, 0.18, 18, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color={darkCol} roughness={0.4} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 돛 위 선명한 노란 줄무늬 5줄 */}
        {[-0.56, -0.28, 0, 0.28, 0.56].map((sz, i) => (
          <mesh key={i} position={[0, 0.72 - Math.abs(sz) * 0.42, sz - 0.12]}>
            <boxGeometry args={[0.21, 0.65 - Math.abs(sz) * 0.45, 0.1]} />
            <meshStandardMaterial color={sailStripe} roughness={0.35} />
          </mesh>
        ))}

        {/* 앞팔 2개 */}
        {[-0.5, 0.5].map((ax, i) => (
          <mesh key={i} position={[ax, -0.3, 0.68]} rotation={[0.5, 0, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.16, 0.48, 0.18]} />
            <meshStandardMaterial color={bodyCol} />
          </mesh>
        ))}

        {/* 길쭉한 악어형 주둥이 + 붉은 눈가 무늬 + 이빨 */}
        <mesh position={[0, 0.2, 0.95]} rotation={[0.42, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.58, 0.72, 0.56]} />
          <meshStandardMaterial color={bodyCol} />
        </mesh>
        <group position={[0, 0.58, 1.56]}>
          <mesh position={[0, 0.08, 0.15]} castShadow={!isGhost}>
            <boxGeometry args={[0.56, 0.36, 1.18]} />
            <meshStandardMaterial color={bodyCol} />
          </mesh>
          <mesh position={[0, -0.18, 0.2]} rotation={[0.22, 0, 0]}>
            <boxGeometry args={[0.48, 0.16, 1.05]} />
            <meshStandardMaterial color={darkCol} />
          </mesh>
          {[-0.18, 0.18].map((tx, i) => (
            <React.Fragment key={i}>
              <mesh position={[tx, -0.08, 0.56]}><coneGeometry args={[0.04, 0.13, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
              <mesh position={[tx, -0.08, 0.32]}><coneGeometry args={[0.04, 0.13, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
            </React.Fragment>
          ))}
          {/* 붉은 눈가 무늬 & 콧등 볏 */}
          <mesh position={[0, 0.3, 0.25]}><boxGeometry args={[0.14, 0.14, 0.45]} /><meshStandardMaterial color="#DC2626" /></mesh>
          <mesh position={[-0.29, 0.12, 0.08]}><boxGeometry args={[0.04, 0.12, 0.18]} /><meshStandardMaterial color="#DC2626" /></mesh>
          <mesh position={[0.29, 0.12, 0.08]}><boxGeometry args={[0.04, 0.12, 0.18]} /><meshStandardMaterial color="#DC2626" /></mesh>
        </group>

        {/* 길고 구불거리는 꼬리 */}
        <mesh position={[0, -0.18, -1.62]} rotation={[0.12, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.42, 0.36, 1.55]} />
          <meshStandardMaterial color={bodyCol} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 10-3. 케찰코아툴루스 (76976 대형 익룡: 4×4, 높이 5 / worldHeight=2.0, halfH=1.0)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_quetzalcoatlus') {
    const bodyGray = c('#64748B');
    const brownTrim = c('#92400E');
    const beakCream = c('#FEF3C7');
    return (
      <group>
        {/* 두 다리 (바닥 -1.0에 정확히 밀착해 둥지/사원 위 착지 가능!) */}
        {[-0.26, 0.26].map((lx, i) => (
          <group key={i} position={[lx, -0.7, -0.1]}>
            <mesh castShadow={!isGhost}><boxGeometry args={[0.14, 0.6, 0.16]} /><meshStandardMaterial color={brownTrim} /></mesh>
            <mesh position={[0, -0.27, 0.12]}><boxGeometry args={[0.22, 0.06, 0.24]} /><meshStandardMaterial color={brownTrim} /></mesh>
          </group>
        ))}

        {/* 몸통 */}
        <mesh position={[0, -0.24, -0.1]} rotation={[-0.2, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.68, 0.48, 1.15]} />
          <meshStandardMaterial color={bodyGray} roughness={0.4} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 4칸 폭의 거대한 양쪽 익룡 날개 (청회색 + 갈색 무늬!) */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.36, -0.1, 0.05]} rotation={[0, 0, side * 0.12]}>
            <mesh position={[side * 0.72, 0.08, 0]} castShadow={!isGhost}>
              <boxGeometry args={[1.45, 0.08, 0.92]} />
              <meshStandardMaterial color={bodyGray} roughness={0.42} transparent={transparent} opacity={opacity} />
            </mesh>
            <mesh position={[side * 0.72, 0.12, 0.38]}>
              <boxGeometry args={[1.42, 0.1, 0.16]} />
              <meshStandardMaterial color={brownTrim} />
            </mesh>
            <mesh position={[side * 1.48, 0.18, -0.1]} rotation={[0, side * 0.2, -side * 0.15]} castShadow={!isGhost}>
              <boxGeometry args={[0.72, 0.06, 0.68]} />
              <meshStandardMaterial color={brownTrim} />
            </mesh>
          </group>
        ))}

        {/* 긴 목 + 벼슬 달린 머리 + 크림/주황/파란 끝 긴 부리 */}
        <mesh position={[0, 0.26, 0.65]} rotation={[0.35, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.28, 0.85, 0.28]} />
          <meshStandardMaterial color={bodyGray} />
        </mesh>
        <group position={[0, 0.68, 1.05]}>
          <mesh castShadow={!isGhost}><boxGeometry args={[0.32, 0.3, 0.48]} /><meshStandardMaterial color={bodyGray} /></mesh>
          {/* 뒤로 뻗은 익룡 벼슬 */}
          <mesh position={[0, 0.16, -0.35]} rotation={[-0.2, 0, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.1, 0.18, 0.56]} />
            <meshStandardMaterial color="#EA580C" />
          </mesh>
          {/* 크림색 긴 부리 + 파란 부리 끝 */}
          <mesh position={[0, -0.02, 0.56]} castShadow={!isGhost}><boxGeometry args={[0.18, 0.18, 0.72]} /><meshStandardMaterial color={beakCream} /></mesh>
          <mesh position={[0, -0.02, 0.96]}><coneGeometry args={[0.1, 0.26, 4]} /><meshStandardMaterial color="#0284C7" /></mesh>
          <mesh position={[-0.17, 0.06, 0.06]}><boxGeometry args={[0.03, 0.08, 0.08]} /><meshStandardMaterial color="#FACC15" /></mesh>
          <mesh position={[0.17, 0.06, 0.06]}><boxGeometry args={[0.03, 0.08, 0.08]} /><meshStandardMaterial color="#FACC15" /></mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 10-4. 모사사우루스 (77983 거대 바다 공룡: 3×6, 높이 4 / worldHeight=1.6, halfH=0.8)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_mosasaurus') {
    const seaBlue = c('#475569');
    const bellyGray = c('#CBD5E1');
    return (
      <group>
        {/* 유선형 하부 배 (바닥 -0.8 정확히 밀착!) */}
        <mesh position={[0, -0.68, 0.1]} castShadow={!isGhost}>
          <boxGeometry args={[1.02, 0.24, 3.2]} />
          <meshStandardMaterial color={bellyGray} roughness={0.35} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 거대한 바다 괴수 등 몸통 */}
        <mesh position={[0, -0.34, 0.1]} castShadow={!isGhost}>
          <boxGeometry args={[1.14, 0.56, 3.35]} />
          <meshStandardMaterial color={seaBlue} roughness={0.32} transparent={transparent} opacity={opacity} />
        </mesh>

        {/* 양옆 대형 지느러미 4개 (앞 2개 + 뒤 2개) */}
        {[-1, 1].map((side) => (
          <React.Fragment key={side}>
            <mesh position={[side * 0.92, -0.52, 0.85]} rotation={[0, side * 0.35, -side * 0.1]} castShadow={!isGhost}>
              <boxGeometry args={[0.92, 0.12, 0.52]} />
              <meshStandardMaterial color={seaBlue} />
            </mesh>
            <mesh position={[side * 0.78, -0.54, -0.65]} rotation={[0, side * 0.3, -side * 0.08]} castShadow={!isGhost}>
              <boxGeometry args={[0.68, 0.1, 0.42]} />
              <meshStandardMaterial color={seaBlue} />
            </mesh>
          </React.Fragment>
        ))}

        {/* 입 벌린 거대 아가리 + 촘촘한 이빨 6개 */}
        <group position={[0, -0.32, 2.25]}>
          <mesh position={[0, 0.18, 0]} castShadow={!isGhost}><boxGeometry args={[0.92, 0.34, 1.15]} /><meshStandardMaterial color={seaBlue} /></mesh>
          <mesh position={[0, -0.18, 0.02]} rotation={[0.18, 0, 0]} castShadow={!isGhost}><boxGeometry args={[0.78, 0.2, 1.05]} /><meshStandardMaterial color={bellyGray} /></mesh>
          {[-0.28, 0, 0.28].map((tx, i) => (
            <React.Fragment key={i}>
              <mesh position={[tx, 0, 0.45]}><coneGeometry args={[0.04, 0.14, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
              <mesh position={[tx, 0, 0.18]}><coneGeometry args={[0.04, 0.14, 4]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
            </React.Fragment>
          ))}
          <mesh position={[-0.47, 0.22, -0.1]}><boxGeometry args={[0.04, 0.12, 0.14]} /><meshStandardMaterial color="#FACC15" /></mesh>
          <mesh position={[0.47, 0.22, -0.1]}><boxGeometry args={[0.04, 0.12, 0.14]} /><meshStandardMaterial color="#FACC15" /></mesh>
        </group>

        {/* 긴 꼬리 & 유선형 수직 꼬리 지느러미 */}
        <mesh position={[0, -0.38, -2.0]} castShadow={!isGhost}><boxGeometry args={[0.56, 0.38, 1.35]} /><meshStandardMaterial color={seaBlue} /></mesh>
        <mesh position={[0, -0.18, -2.72]} rotation={[-0.25, 0, 0]} castShadow={!isGhost}><boxGeometry args={[0.12, 0.85, 0.48]} /><meshStandardMaterial color={seaBlue} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 10-5. 수상 부표 헬기 (77983 주황·검정 플로트 헬기: 3×4, 높이 5 / halfH=1.0)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_float_heli') {
    const orange = c('#F97316');
    const dark = c('#1E293B');
    return (
      <group>
        {/* 수상 착륙용 대형 부표 플로트 2개 (바닥 -1.0 밀착!) */}
        {[-0.78, 0.78].map((sx, i) => (
          <mesh key={i} position={[sx, -0.82, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.18, 0.18, 2.35, 14]} />
            <meshStandardMaterial color={orange} roughness={0.35} />
          </mesh>
        ))}
        {/* 주황·검정 헬기 동체 + 투명 유리 조종석 */}
        <mesh position={[0, -0.25, -0.15]} castShadow={!isGhost}>
          <boxGeometry args={[1.18, 0.82, 1.85]} />
          <meshStandardMaterial color={orange} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, -0.18, 0.98]} castShadow={!isGhost}>
          <boxGeometry args={[1.05, 0.66, 0.72]} />
          <meshStandardMaterial color="#7CE8FF" transparent opacity={0.62} roughness={0.08} />
        </mesh>
        <mesh position={[0, -0.12, -1.45]} castShadow={!isGhost}><boxGeometry args={[0.32, 0.32, 1.1]} /><meshStandardMaterial color={dark} /></mesh>
        <mesh position={[0, 0.22, -1.88]} castShadow={!isGhost}><boxGeometry args={[0.12, 0.65, 0.4]} /><meshStandardMaterial color={orange} /></mesh>
        {/* 4엽 로터 */}
        <mesh position={[0, 0.42, -0.1]}><cylinderGeometry args={[0.15, 0.17, 0.56, 12]} /><meshStandardMaterial color={dark} /></mesh>
        <mesh position={[0, 0.68, -0.1]} castShadow={!isGhost}><boxGeometry args={[2.7, 0.08, 0.24]} /><meshStandardMaterial color={dark} /></mesh>
        <mesh position={[0, 0.68, -0.1]} castShadow={!isGhost}><boxGeometry args={[0.24, 0.08, 2.7]} /><meshStandardMaterial color={dark} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 10-6. 고대 둥지 & 공룡 알 (76976 t=386s 사원 2층 둥지: 2×2, 높이 2 / halfH=0.4)
  // --------------------------------------------------------------------------
  if (typeId === 'jw_dino_nest') {
    return (
      <group>
        {/* 나뭇가지 둥지 바닥 (-0.4 밀착!) */}
        <mesh position={[0, -0.24, 0]} castShadow={!isGhost}>
          <cylinderGeometry args={[0.88, 0.96, 0.32, 16]} />
          <meshStandardMaterial color={c('#78350F')} roughness={0.65} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 온전한 큰 공룡 알 1개 */}
        <mesh position={[-0.28, 0.06, 0.12]} scale={[1, 1.35, 1]} castShadow={!isGhost}>
          <sphereGeometry args={[0.24, 14, 14]} />
          <meshStandardMaterial color="#FEFCE8" roughness={0.3} />
        </mesh>
        {/* 부화해 깨진 알껍질 1개 */}
        <mesh position={[0.3, -0.02, -0.1]} scale={[1, 1.2, 1]} castShadow={!isGhost}>
          <sphereGeometry args={[0.22, 14, 10, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.6]} />
          <meshStandardMaterial color="#FDE68A" roughness={0.35} />
        </mesh>
        {/* 덩굴 잎 장식 */}
        <mesh position={[0.55, -0.12, 0.52]}><boxGeometry args={[0.42, 0.1, 0.26]} /><meshStandardMaterial color="#16A34A" /></mesh>
        <mesh position={[-0.58, -0.12, -0.48]}><boxGeometry args={[0.42, 0.1, 0.26]} /><meshStandardMaterial color="#16A34A" /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 11. 쥬라기 월드 인물 미니피규어 7종 (오웬·클레어·그랜트·카일라 + 조라·루미스·덩컨)
  // --------------------------------------------------------------------------
  const person = (() => {
    switch (typeId) {
      case 'jw_owen':
        return { pants: '#334155', torso: '#0284C7', vest: '#78350F', skin: '#F5CBA7', hair: '#78350F', hat: 'none', item: 'rifle' };
      case 'jw_claire':
        return { pants: '#1E293B', torso: '#0F766E', vest: '#0D9488', skin: '#FDE68A', hair: '#EA580C', hat: 'none', item: 'radio' };
      case 'jw_grant':
        return { pants: '#78350F', torso: '#64748B', vest: '#94A3B8', skin: '#F5CBA7', hair: '#94A3B8', hat: 'fedora', item: 'claw' };
      case 'jw_zora':
        return { pants: '#1E293B', torso: '#334155', vest: '#18181B', skin: '#FDE68A', hair: '#FACC15', hat: 'none', item: 'rifle' };
      case 'jw_loomis':
        return { pants: '#475569', torso: '#92400E', vest: '#B45309', skin: '#F5CBA7', hair: '#57534E', hat: 'none', item: 'claw' };
      case 'jw_duncan':
        return { pants: '#334155', torso: '#F472B6', vest: '#475569', skin: '#8D5524', hair: '#15803D', hat: 'beret', item: 'rifle' };
      case 'jw_kayla':
      default:
        return { pants: '#3F6212', torso: '#4D7C0F', vest: '#365314', skin: '#8D5524', hair: '#18181B', hat: 'pilot', item: 'none' };
    }
  })();

  return (
    <group>
      {/* 두 다리 (바닥 -1.2 밀착!) */}
      {[-0.17, 0.17].map((x, i) => (
        <mesh key={i} position={[x, -0.83, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.26, 0.74, 0.34]} />
          <meshStandardMaterial color={c(person.pants)} roughness={0.35} transparent={transparent} opacity={opacity} />
        </mesh>
      ))}
      <mesh position={[0, -0.02, 0]} castShadow={!isGhost}>
        <boxGeometry args={[0.64, 0.66, 0.36]} />
        <meshStandardMaterial color={c(person.torso)} roughness={0.32} transparent={transparent} opacity={opacity} />
      </mesh>
      {/* 조끼 디테일 */}
      <mesh position={[0, -0.02, 0.19]}>
        <boxGeometry args={[0.52, 0.58, 0.04]} />
        <meshStandardMaterial color={c(person.vest)} />
      </mesh>
      {/* 양팔 */}
      {[-0.42, 0.42].map((x, i) => (
        <mesh key={i} position={[x, -0.02, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.18, 0.56, 0.22]} />
          <meshStandardMaterial color={c(person.torso)} />
        </mesh>
      ))}

      {/* 장비 소품 */}
      {person.item === 'rifle' && (
        <mesh position={[0.48, -0.1, 0.34]} rotation={[Math.PI / 3, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.1, 0.65, 0.14]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
      )}
      {person.item === 'claw' && (
        <mesh position={[0.48, -0.1, 0.3]} rotation={[0.4, 0, 0]}>
          <coneGeometry args={[0.07, 0.28, 5]} />
          <meshStandardMaterial color="#FEF3C7" />
        </mesh>
      )}

      {/* 얼굴 & 탐험 모자 / 파일럿 헬멧 */}
      <group position={[0, 0.62, 0]}>
        <mesh castShadow={!isGhost}>
          <cylinderGeometry args={[0.27, 0.27, 0.44, 22]} />
          <meshStandardMaterial color={c(person.skin)} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[-0.1, 0.04, 0.27]}><boxGeometry args={[0.07, 0.07, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>
        <mesh position={[0.1, 0.04, 0.27]}><boxGeometry args={[0.07, 0.07, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.29, 0.29, 0.18, 18]} />
          <meshStandardMaterial color={c(person.hair)} />
        </mesh>
        {person.hat === 'fedora' && (
          <>
            <mesh position={[0, 0.28, 0]}><cylinderGeometry args={[0.46, 0.46, 0.05, 18]} /><meshStandardMaterial color="#D6D3D1" /></mesh>
            <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.26, 0.29, 0.2, 16]} /><meshStandardMaterial color="#D6D3D1" /></mesh>
          </>
        )}
        {person.hat === 'pilot' && (
          <mesh position={[0, 0.18, 0.24]}><boxGeometry args={[0.44, 0.14, 0.1]} /><meshStandardMaterial color="#38BDF8" transparent opacity={0.75} /></mesh>
        )}
        {person.hat === 'beret' && (
          <mesh position={[0.04, 0.34, 0]} rotation={[0, 0, -0.18]}><cylinderGeometry args={[0.32, 0.28, 0.14, 16]} /><meshStandardMaterial color="#15803D" /></mesh>
        )}
      </group>
    </group>
  );
};
