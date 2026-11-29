import React from 'react';

interface LegoRacerItemProps {
  typeId: string;
  isGhost?: boolean;
  isEraseHover?: boolean;
}

/** 바퀴 4개 공통 렌더링 도우미 */
const CarWheels: React.FC<{
  positions: [number, number, number][];
  radius: number;
  width: number;
  isGhost?: boolean;
}> = ({ positions, radius, width, isGhost }) => (
  <>
    {positions.map((pos, i) => (
      <group key={i} position={pos}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow={!isGhost}>
          <cylinderGeometry args={[radius, radius, width, 20]} />
          <meshStandardMaterial color="#18181B" roughness={0.78} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius * 0.55, radius * 0.55, width + 0.04, 14]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.55} roughness={0.25} />
        </mesh>
      </group>
    ))}
  </>
);

/**
 * 레고 레이서 (LEGO Racers) 시리즈 10종
 * F1 레이싱카, 블루 터보 슈퍼카, 옐로우 랠리카, 거대 바퀴 몬스터 트럭,
 * 레이싱 바이크, 경찰 인터셉터, 레이싱 드라이버 2종, 체크무늬 결승선 아치, 서킷 배리어!
 */
export const LegoRacerItem: React.FC<LegoRacerItemProps> = ({
  typeId,
  isGhost = false,
  isEraseHover = false,
}) => {
  const transparent = isGhost || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : 1;
  const c = (hex: string) => (isEraseHover ? '#FF3B30' : hex);

  // --------------------------------------------------------------------------
  // 1. 레드 F1 레이싱카 (2×4, 높이 3) — 프론트 윙, 4바퀴, 거대 리어 스포일러!
  // --------------------------------------------------------------------------
  if (typeId === 'racer_f1_red') {
    return (
      <group>
        <CarWheels
          positions={[[-0.86, -0.22, 1.25], [0.86, -0.22, 1.25], [-0.88, -0.18, -1.2], [0.88, -0.18, -1.2]]}
          radius={0.38}
          width={0.34}
          isGhost={isGhost}
        />
        {/* 날렵한 F1 중앙 차체 */}
        <mesh position={[0, -0.1, 0.1]} castShadow={!isGhost}>
          <boxGeometry args={[0.92, 0.42, 3.2]} />
          <meshStandardMaterial color={c('#E52521')} roughness={0.22} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 사이드 포드 */}
        <mesh position={[0, -0.12, -0.1]} castShadow={!isGhost}>
          <boxGeometry args={[1.55, 0.36, 1.45]} />
          <meshStandardMaterial color={c('#DC2626')} roughness={0.22} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 앞 프론트 윙 */}
        <mesh position={[0, -0.34, 1.78]} castShadow={!isGhost}>
          <boxGeometry args={[1.85, 0.12, 0.42]} />
          <meshStandardMaterial color={c('#F8FAFC')} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 조종석 & 에어 인테이크 */}
        <mesh position={[0, 0.22, -0.22]} castShadow={!isGhost}>
          <boxGeometry args={[0.68, 0.36, 0.95]} />
          <meshStandardMaterial color="#18181B" />
        </mesh>
        {/* 거대한 리어 스포일러 윙 */}
        <mesh position={[0, 0.16, -1.62]}><boxGeometry args={[0.16, 0.56, 0.22]} /><meshStandardMaterial color="#18181B" /></mesh>
        <mesh position={[0, 0.46, -1.68]} castShadow={!isGhost}>
          <boxGeometry args={[1.85, 0.12, 0.46]} />
          <meshStandardMaterial color={c('#E52521')} roughness={0.22} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 흰색 레이싱 넘버 스트라이프 */}
        <mesh position={[0, 0.12, 1.05]}><boxGeometry args={[0.36, 0.04, 0.9]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 2. 블루 터보 슈퍼카 / 옐로우 랠리카 / 경찰 인터셉터 (2×4, 높이 3)
  // --------------------------------------------------------------------------
  if (typeId === 'racer_super_blue' || typeId === 'racer_rally_yellow' || typeId === 'racer_police') {
    const bodyColor =
      typeId === 'racer_super_blue'
        ? '#0284C7'
        : typeId === 'racer_rally_yellow'
          ? '#FACC15'
          : '#18181B';
    const stripeColor =
      typeId === 'racer_super_blue'
        ? '#F8FAFC'
        : typeId === 'racer_rally_yellow'
          ? '#18181B'
          : '#FFFFFF';

    return (
      <group>
        <CarWheels
          positions={[[-0.86, -0.24, 1.15], [0.86, -0.24, 1.15], [-0.86, -0.24, -1.15], [0.86, -0.24, -1.15]]}
          radius={0.36}
          width={0.3}
          isGhost={isGhost}
        />
        {/* 하단 차체 */}
        <mesh position={[0, -0.1, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.76, 0.48, 3.65]} />
          <meshStandardMaterial color={c(bodyColor)} roughness={0.22} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 레이싱 스트라이프 */}
        <mesh position={[0, 0.15, 0.9]}>
          <boxGeometry args={[0.42, 0.04, 1.65]} />
          <meshStandardMaterial color={stripeColor} />
        </mesh>
        {/* 투명 유리 캐노피(운전석) */}
        <mesh position={[0, 0.34, -0.18]} castShadow={!isGhost}>
          <boxGeometry args={[1.42, 0.44, 1.48]} />
          <meshStandardMaterial color="#7CE8FF" transparent opacity={0.62} roughness={0.1} />
        </mesh>
        {/* 지붕 뚜껑 */}
        <mesh position={[0, 0.56, -0.24]} castShadow={!isGhost}>
          <boxGeometry args={[1.38, 0.08, 1.15]} />
          <meshStandardMaterial color={typeId === 'racer_police' ? '#FFFFFF' : c(bodyColor)} />
        </mesh>
        {/* 노란 헤드라이트 2개 & 빨간 브레이크등 2개 */}
        <mesh position={[-0.58, -0.05, 1.84]}><boxGeometry args={[0.36, 0.18, 0.05]} /><meshStandardMaterial color="#FEF08A" emissive="#FACC15" emissiveIntensity={0.6} /></mesh>
        <mesh position={[0.58, -0.05, 1.84]}><boxGeometry args={[0.36, 0.18, 0.05]} /><meshStandardMaterial color="#FEF08A" emissive="#FACC15" emissiveIntensity={0.6} /></mesh>
        <mesh position={[-0.58, -0.05, -1.84]}><boxGeometry args={[0.36, 0.16, 0.05]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.5} /></mesh>
        <mesh position={[0.58, -0.05, -1.84]}><boxGeometry args={[0.36, 0.16, 0.05]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.5} /></mesh>

        {/* 리어 스포일러 */}
        <mesh position={[0, 0.34, -1.68]} castShadow={!isGhost}>
          <boxGeometry args={[1.72, 0.1, 0.32]} />
          <meshStandardMaterial color={typeId === 'racer_rally_yellow' ? '#18181B' : c(bodyColor)} />
        </mesh>

        {/* 경찰 인터셉터 지붕 경광등! */}
        {typeId === 'racer_police' && (
          <group position={[0, 0.68, -0.2]}>
            <mesh position={[-0.3, 0, 0]}><boxGeometry args={[0.45, 0.16, 0.24]} /><meshStandardMaterial color="#2563EB" emissive="#3B82F6" emissiveIntensity={0.8} /></mesh>
            <mesh position={[0.3, 0, 0]}><boxGeometry args={[0.45, 0.16, 0.24]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.8} /></mesh>
          </group>
        )}
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 3. 거대 바퀴 몬스터 트럭 (3×4, 높이 5)
  // --------------------------------------------------------------------------
  if (typeId === 'racer_monster') {
    return (
      <group>
        {/* 초대형 빅풋 오프로드 타이어 4개! */}
        <CarWheels
          positions={[[-1.18, -0.35, 1.15], [1.18, -0.35, 1.15], [-1.18, -0.35, -1.15], [1.18, -0.35, -1.15]]}
          radius={0.64}
          width={0.54}
          isGhost={isGhost}
        />
        {/* 높은 서스펜션 차축 */}
        <mesh position={[0, -0.2, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.6, 0.38, 2.8]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        {/* 네온 초록 몬스터 픽업 차체 */}
        <mesh position={[0, 0.26, 0]} castShadow={!isGhost}>
          <boxGeometry args={[2.0, 0.56, 3.55]} />
          <meshStandardMaterial color={c('#16A34A')} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 운전석 캐빈 */}
        <mesh position={[0, 0.72, 0.15]} castShadow={!isGhost}>
          <boxGeometry args={[1.7, 0.46, 1.45]} />
          <meshStandardMaterial color="#7CE8FF" transparent opacity={0.62} />
        </mesh>
        <mesh position={[0, 0.96, 0.15]} castShadow={!isGhost}>
          <boxGeometry args={[1.72, 0.12, 1.48]} />
          <meshStandardMaterial color={c('#16A34A')} />
        </mesh>
        {/* 노란 지붕 서치라이트 2개 */}
        <mesh position={[-0.4, 1.08, 0.65]}><boxGeometry args={[0.24, 0.14, 0.16]} /><meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.6} /></mesh>
        <mesh position={[0.4, 1.08, 0.65]}><boxGeometry args={[0.24, 0.14, 0.16]} /><meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.6} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 4. 터보 레이싱 바이크 (1×3, 높이 3)
  // --------------------------------------------------------------------------
  if (typeId === 'racer_bike') {
    return (
      <group>
        <CarWheels
          positions={[[0, -0.18, 0.95], [0, -0.18, -0.95]]}
          radius={0.42}
          width={0.34}
          isGhost={isGhost}
        />
        <mesh position={[0, 0.08, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.48, 0.48, 2.0]} />
          <meshStandardMaterial color={c('#F97316')} roughness={0.22} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 앞 윈드스크린 & 핸들바 */}
        <mesh position={[0, 0.42, 0.65]} rotation={[-0.45, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.42, 0.36, 0.48]} />
          <meshStandardMaterial color="#7CE8FF" transparent opacity={0.65} />
        </mesh>
        <mesh position={[0, 0.45, 0.45]}><boxGeometry args={[0.88, 0.08, 0.08]} /><meshStandardMaterial color="#18181B" /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 5. 체크무늬 서킷 결승선 아치 + 출발 신호등 (4×1, 높이 6)
  // --------------------------------------------------------------------------
  if (typeId === 'racer_arch') {
    return (
      <group>
        {/* 왼쪽·오른쪽 기둥 */}
        <mesh position={[-1.65, -0.1, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.56, 2.15, 0.56]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.35} />
        </mesh>
        <mesh position={[1.65, -0.1, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.56, 2.15, 0.56]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.35} />
        </mesh>
        {/* 상단 체크무늬(흑백) 아치 보드 */}
        <mesh position={[0, 0.92, 0]} castShadow={!isGhost}>
          <boxGeometry args={[3.9, 0.48, 0.62]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        {[-1.5, -0.5, 0.5, 1.5].map((x, i) => (
          <mesh key={i} position={[x, 0.92, 0.32]}>
            <boxGeometry args={[0.48, 0.46, 0.04]} />
            <meshStandardMaterial color="#111827" />
          </mesh>
        ))}
        {/* 중앙 빨강·노랑·초록 레이싱 출발 신호등! */}
        <group position={[0, 0.56, 0.34]}>
          <mesh><boxGeometry args={[1.1, 0.34, 0.14]} /><meshStandardMaterial color="#18181B" /></mesh>
          <mesh position={[-0.32, 0, 0.08]}><sphereGeometry args={[0.1, 12, 12]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.8} /></mesh>
          <mesh position={[0, 0, 0.08]}><sphereGeometry args={[0.1, 12, 12]} /><meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.8} /></mesh>
          <mesh position={[0.32, 0, 0.08]}><sphereGeometry args={[0.1, 12, 12]} /><meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.8} /></mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 6. 서킷 배리어 & 주황 라바콘 (2×1, 높이 2)
  // --------------------------------------------------------------------------
  if (typeId === 'racer_barrier') {
    return (
      <group>
        <mesh position={[-0.48, -0.1, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.92, 0.58, 0.58]} />
          <meshStandardMaterial color={c('#E52521')} roughness={0.3} />
        </mesh>
        <mesh position={[0.48, -0.1, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.92, 0.58, 0.58]} />
          <meshStandardMaterial color={c('#FFFFFF')} roughness={0.3} />
        </mesh>
        {/* 위쪽 주황 라바콘 */}
        <mesh position={[0, 0.32, 0]} castShadow={!isGhost}>
          <coneGeometry args={[0.22, 0.42, 14]} />
          <meshStandardMaterial color="#F97316" />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 7. 레드 / 블루 레이싱 드라이버 미니피규어 (풀페이스 헬멧 + 트로피/체크 깃발!)
  // --------------------------------------------------------------------------
  const isRed = typeId === 'racer_driver_red';
  const suitColor = isRed ? '#E52521' : '#0284C7';
  const helmetColor = isRed ? '#E52521' : '#FFFFFF';

  return (
    <group>
      {[-0.17, 0.17].map((x, i) => (
        <mesh key={i} position={[x, -0.82, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.26, 0.72, 0.34]} />
          <meshStandardMaterial color={c(suitColor)} roughness={0.28} transparent={transparent} opacity={opacity} />
        </mesh>
      ))}
      <mesh position={[0, -0.02, 0]} castShadow={!isGhost}>
        <boxGeometry args={[0.64, 0.66, 0.36]} />
        <meshStandardMaterial color={c(suitColor)} roughness={0.28} transparent={transparent} opacity={opacity} />
      </mesh>
      {/* 가슴 체크무늬 레이싱 띠 */}
      <mesh position={[0, 0.04, 0.19]}><boxGeometry args={[0.64, 0.14, 0.03]} /><meshStandardMaterial color="#FFFFFF" /></mesh>

      {[-0.42, 0.42].map((x, i) => (
        <group key={i} position={[x, -0.02, 0]}>
          <mesh castShadow={!isGhost}><boxGeometry args={[0.18, 0.54, 0.22]} /><meshStandardMaterial color={c(suitColor)} /></mesh>
          <mesh position={[0, -0.32, 0.04]}><cylinderGeometry args={[0.09, 0.09, 0.14, 14]} /><meshStandardMaterial color="#18181B" /></mesh>
        </group>
      ))}

      {/* 오른손 소품: 레드=황금 우승 트로피 / 블루=체크무늬 레이싱 깃발 */}
      {isRed ? (
        <group position={[0.48, -0.14, 0.26]}>
          <mesh position={[0, -0.12, 0]}><cylinderGeometry args={[0.12, 0.14, 0.12, 12]} /><meshStandardMaterial color="#FACC15" metalness={0.8} roughness={0.18} /></mesh>
          <mesh position={[0, 0.08, 0]} castShadow={!isGhost}><cylinderGeometry args={[0.18, 0.08, 0.3, 14]} /><meshStandardMaterial color="#FACC15" metalness={0.8} roughness={0.18} /></mesh>
        </group>
      ) : (
        <group position={[0.48, 0.14, 0.26]}>
          <mesh><cylinderGeometry args={[0.03, 0.03, 1.0, 10]} /><meshStandardMaterial color="#94A3B8" /></mesh>
          <mesh position={[0.24, 0.34, 0]}><boxGeometry args={[0.46, 0.32, 0.04]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
          <mesh position={[0.14, 0.42, 0.025]}><boxGeometry args={[0.2, 0.14, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>
          <mesh position={[0.34, 0.26, 0.025]}><boxGeometry args={[0.2, 0.14, 0.02]} /><meshStandardMaterial color="#111827" /></mesh>
        </group>
      )}

      {/* 풀페이스 레이싱 헬멧 + 검정 바이저 */}
      <group position={[0, 0.64, 0]}>
        <mesh castShadow={!isGhost}>
          <sphereGeometry args={[0.35, 22, 18]} />
          <meshStandardMaterial color={c(helmetColor)} roughness={0.2} transparent={transparent} opacity={opacity} />
        </mesh>
        <mesh position={[0, 0.02, 0.22]}>
          <boxGeometry args={[0.44, 0.22, 0.22]} />
          <meshStandardMaterial color="#111827" metalness={0.6} roughness={0.15} />
        </mesh>
      </group>
    </group>
  );
};
