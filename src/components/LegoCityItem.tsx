import React from 'react';

interface LegoCityItemProps {
  typeId: string;
  isGhost?: boolean;
  isEraseHover?: boolean;
}

/** 차량 바퀴 공통 도우미 */
const CityWheels: React.FC<{ zList: number[]; y?: number; isGhost?: boolean }> = ({
  zList,
  y = -0.42,
  isGhost,
}) => (
  <>
    {zList.map((z, idx) => (
      <React.Fragment key={idx}>
        {[-0.86, 0.86].map((x, side) => (
          <group key={side} position={[x, y, z]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow={!isGhost}>
              <cylinderGeometry args={[0.36, 0.36, 0.28, 18]} />
              <meshStandardMaterial color="#18181B" roughness={0.78} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.19, 0.19, 0.31, 14]} />
              <meshStandardMaterial color="#CBD5E1" metalness={0.5} />
            </mesh>
          </group>
        ))}
      </React.Fragment>
    ))}
  </>
);

/**
 * 레고 시티 (LEGO City) 12종 전용 3D 컴포넌트
 * 소방 사다리차, 119 구급차, 시티 버스, 경찰 헬리콥터, 공사장 포크레인, 시티 고속열차,
 * 직선/사거리 아스팔트 도로판(4×4), 신호등, 가로등, 빨간 소화전, 공원 벤치!
 */
export const LegoCityItem: React.FC<LegoCityItemProps> = ({
  typeId,
  isGhost = false,
  isEraseHover = false,
}) => {
  const transparent = isGhost || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : 1;
  const c = (hex: string) => (isEraseHover ? '#FF3B30' : hex);

  // --------------------------------------------------------------------------
  // 1. 4×4 직선 아스팔트 도로판 / 사거리 횡단보도 도로판
  // --------------------------------------------------------------------------
  if (typeId === 'city_road_straight' || typeId === 'city_road_cross') {
    const isCross = typeId === 'city_road_cross';
    return (
      <group>
        {/* 진한 회색 아스팔트 도로 */}
        <mesh receiveShadow={!isGhost}>
          <boxGeometry args={[3.98, 0.38, 3.98]} />
          <meshStandardMaterial color={c('#334155')} roughness={0.75} transparent={transparent} opacity={opacity} />
        </mesh>

        {!isCross ? (
          // 직선 도로: 가운데 하얀 점선 + 양옆 회색 보도 경계선
          <>
            {[-1.2, 0, 1.2].map((z, i) => (
              <mesh key={i} position={[0, 0.2, z]}>
                <boxGeometry args={[0.18, 0.03, 0.72]} />
                <meshStandardMaterial color="#F8FAFC" />
              </mesh>
            ))}
            <mesh position={[-1.78, 0.2, 0]}><boxGeometry args={[0.38, 0.05, 3.98]} /><meshStandardMaterial color="#94A3B8" /></mesh>
            <mesh position={[1.78, 0.2, 0]}><boxGeometry args={[0.38, 0.05, 3.98]} /><meshStandardMaterial color="#94A3B8" /></mesh>
          </>
        ) : (
          // 사거리 교차로: 4방향 하얀 횡단보도 줄무늬!
          <>
            {[-0.9, -0.3, 0.3, 0.9].map((offset, i) => (
              <React.Fragment key={i}>
                <mesh position={[offset, 0.2, 1.52]}><boxGeometry args={[0.26, 0.03, 0.65]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
                <mesh position={[offset, 0.2, -1.52]}><boxGeometry args={[0.26, 0.03, 0.65]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
                <mesh position={[1.52, 0.2, offset]}><boxGeometry args={[0.65, 0.03, 0.26]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
                <mesh position={[-1.52, 0.2, offset]}><boxGeometry args={[0.65, 0.03, 0.26]} /><meshStandardMaterial color="#F8FAFC" /></mesh>
              </React.Fragment>
            ))}
          </>
        )}
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 2. 소방 사다리차 (2×4, 높이 4)
  // --------------------------------------------------------------------------
  if (typeId === 'city_firetruck') {
    return (
      <group>
        <CityWheels zList={[1.15, -1.15]} isGhost={isGhost} />
        <mesh position={[0, -0.1, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.82, 0.72, 3.7]} />
          <meshStandardMaterial color={c('#E52521')} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 운전석 유리 */}
        <mesh position={[0, 0.38, 1.15]} castShadow={!isGhost}>
          <boxGeometry args={[1.68, 0.56, 1.1]} />
          <meshStandardMaterial color="#7CE8FF" transparent opacity={0.62} />
        </mesh>
        <mesh position={[0, 0.68, 1.12]}><boxGeometry args={[1.7, 0.12, 1.15]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        {/* 지붕 경광등 */}
        <mesh position={[-0.35, 0.8, 1.35]}><boxGeometry args={[0.38, 0.16, 0.2]} /><meshStandardMaterial color="#2563EB" emissive="#3B82F6" emissiveIntensity={0.8} /></mesh>
        <mesh position={[0.35, 0.8, 1.35]}><boxGeometry args={[0.38, 0.16, 0.2]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.8} /></mesh>
        {/* 길게 뻗은 은색 고가 사다리! */}
        <group position={[0, 0.52, -0.65]} rotation={[-0.28, 0, 0]}>
          <mesh position={[-0.3, 0, 0]} castShadow={!isGhost}><boxGeometry args={[0.1, 0.12, 2.7]} /><meshStandardMaterial color="#CBD5E1" metalness={0.5} /></mesh>
          <mesh position={[0.3, 0, 0]} castShadow={!isGhost}><boxGeometry args={[0.1, 0.12, 2.7]} /><meshStandardMaterial color="#CBD5E1" metalness={0.5} /></mesh>
          {[-1.0, -0.5, 0, 0.5, 1.0].map((z, i) => (
            <mesh key={i} position={[0, 0, z]}><boxGeometry args={[0.6, 0.07, 0.08]} /><meshStandardMaterial color="#E2E8F0" /></mesh>
          ))}
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 3. 119 구급차 (2×4, 높이 4)
  // --------------------------------------------------------------------------
  if (typeId === 'city_ambulance') {
    return (
      <group>
        <CityWheels zList={[1.15, -1.15]} isGhost={isGhost} />
        <mesh position={[0, -0.05, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.82, 0.76, 3.68]} />
          <meshStandardMaterial color={c('#F8FAFC')} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 빨간 띠 */}
        <mesh position={[0, -0.12, 0]}><boxGeometry args={[1.85, 0.18, 3.7]} /><meshStandardMaterial color="#EF4444" /></mesh>
        {/* 운전석 + 뒤 환자실 */}
        <mesh position={[0, 0.42, 1.2]}><boxGeometry args={[1.66, 0.5, 0.95]} /><meshStandardMaterial color="#7CE8FF" transparent opacity={0.62} /></mesh>
        <mesh position={[0, 0.48, -0.45]} castShadow={!isGhost}><boxGeometry args={[1.76, 0.64, 2.35]} /><meshStandardMaterial color="#FFFFFF" /></mesh>
        {/* 양옆 빨간 십자가(➕) 마크! */}
        {[-0.9, 0.9].map((x, i) => (
          <group key={i} position={[x, 0.46, -0.45]}>
            <mesh><boxGeometry args={[0.04, 0.42, 0.14]} /><meshStandardMaterial color="#EF4444" /></mesh>
            <mesh><boxGeometry args={[0.04, 0.14, 0.42]} /><meshStandardMaterial color="#EF4444" /></mesh>
          </group>
        ))}
        {/* 지붕 119 경광등 */}
        <mesh position={[-0.35, 0.86, 0.85]}><boxGeometry args={[0.38, 0.16, 0.22]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.8} /></mesh>
        <mesh position={[0.35, 0.86, 0.85]}><boxGeometry args={[0.38, 0.16, 0.22]} /><meshStandardMaterial color="#2563EB" emissive="#3B82F6" emissiveIntensity={0.8} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 4. 노란 시티 버스 (2×5, 높이 4)
  // --------------------------------------------------------------------------
  if (typeId === 'city_bus') {
    return (
      <group>
        <CityWheels zList={[1.45, -1.45]} isGhost={isGhost} />
        <mesh position={[0, -0.06, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.84, 0.72, 4.75]} />
          <meshStandardMaterial color={c('#FACC15')} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 넓은 통유리 창문 라인 */}
        <mesh position={[0, 0.46, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.74, 0.56, 4.55]} />
          <meshStandardMaterial color="#7CE8FF" transparent opacity={0.62} />
        </mesh>
        {/* 버스 지붕 */}
        <mesh position={[0, 0.78, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.82, 0.14, 4.7]} />
          <meshStandardMaterial color={c('#FACC15')} />
        </mesh>
        {/* 앞 헤드라이트 */}
        <mesh position={[-0.58, -0.16, 2.39]}><boxGeometry args={[0.32, 0.18, 0.04]} /><meshStandardMaterial color="#FEF08A" emissive="#FACC15" emissiveIntensity={0.6} /></mesh>
        <mesh position={[0.58, -0.16, 2.39]}><boxGeometry args={[0.32, 0.18, 0.04]} /><meshStandardMaterial color="#FEF08A" emissive="#FACC15" emissiveIntensity={0.6} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 5. 경찰 구조 헬리콥터 (3×5, 높이 5)
  // --------------------------------------------------------------------------
  if (typeId === 'city_heli') {
    return (
      <group>
        {/* 착륙 스키드 다리 2개 */}
        {[-0.78, 0.78].map((x, i) => (
          <group key={i} position={[x, -0.82, 0.25]}>
            <mesh><boxGeometry args={[0.14, 0.12, 2.4]} /><meshStandardMaterial color="#334155" /></mesh>
            <mesh position={[0, 0.22, 0.6]}><boxGeometry args={[0.1, 0.42, 0.1]} /><meshStandardMaterial color="#334155" /></mesh>
            <mesh position={[0, 0.22, -0.6]}><boxGeometry args={[0.1, 0.42, 0.1]} /><meshStandardMaterial color="#334155" /></mesh>
          </group>
        ))}
        {/* 파랑/하양 헬기 동체 */}
        <mesh position={[0, -0.15, 0.35]} castShadow={!isGhost}>
          <boxGeometry args={[1.55, 0.95, 2.3]} />
          <meshStandardMaterial color={c('#1D4ED8')} roughness={0.25} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 투명 조종석 앞유리 */}
        <mesh position={[0, -0.05, 1.55]} castShadow={!isGhost}>
          <boxGeometry args={[1.38, 0.72, 0.75]} />
          <meshStandardMaterial color="#7CE8FF" transparent opacity={0.65} />
        </mesh>
        {/* 꼬리 붐 & 꼬리 로터 */}
        <mesh position={[0, 0.02, -1.45]} castShadow={!isGhost}>
          <boxGeometry args={[0.38, 0.36, 1.85]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0, 0.25, -2.28]}><boxGeometry args={[0.16, 0.72, 0.42]} /><meshStandardMaterial color="#1D4ED8" /></mesh>
        <mesh position={[0.14, 0.28, -2.28]}><boxGeometry args={[0.06, 0.78, 0.14]} /><meshStandardMaterial color="#18181B" /></mesh>
        {/* 거대한 메인 프로펠러 십자 날개! */}
        <mesh position={[0, 0.56, 0.25]}><cylinderGeometry args={[0.14, 0.14, 0.48, 12]} /><meshStandardMaterial color="#334155" /></mesh>
        <mesh position={[0, 0.8, 0.25]} castShadow={!isGhost}><boxGeometry args={[2.9, 0.06, 0.24]} /><meshStandardMaterial color="#18181B" /></mesh>
        <mesh position={[0, 0.8, 0.25]} castShadow={!isGhost}><boxGeometry args={[0.24, 0.06, 2.9]} /><meshStandardMaterial color="#18181B" /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 6. 공사장 포크레인 (2×4, 높이 4)
  // --------------------------------------------------------------------------
  if (typeId === 'city_excavator') {
    return (
      <group>
        {/* 검은 무한궤도 트랙 양옆 */}
        {[-0.78, 0.78].map((x, i) => (
          <mesh key={i} position={[x, -0.45, -0.35]} castShadow={!isGhost}>
            <boxGeometry args={[0.38, 0.54, 2.35]} />
            <meshStandardMaterial color="#18181B" roughness={0.8} />
          </mesh>
        ))}
        {/* 노란 포크레인 회전 본체 */}
        <mesh position={[0, 0.05, -0.45]} castShadow={!isGhost}>
          <boxGeometry args={[1.55, 0.62, 1.95]} />
          <meshStandardMaterial color={c('#F59E0B')} roughness={0.3} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 운전석 유리 부스 */}
        <mesh position={[-0.25, 0.58, -0.25]} castShadow={!isGhost}>
          <boxGeometry args={[0.92, 0.58, 0.98]} />
          <meshStandardMaterial color="#7CE8FF" transparent opacity={0.6} />
        </mesh>
        {/* 앞으로 뻗은 굴삭기 붐 팔 & 삽(버킷)! */}
        <mesh position={[0.35, 0.45, 0.85]} rotation={[0.55, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.28, 0.28, 1.45]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
        <mesh position={[0.35, -0.1, 1.55]} rotation={[-0.4, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.62, 0.48, 0.58]} />
          <meshStandardMaterial color="#334155" metalness={0.4} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 7. 시티 고속열차 기관차 (2×5, 높이 4)
  // --------------------------------------------------------------------------
  if (typeId === 'city_train') {
    return (
      <group>
        <CityWheels zList={[1.5, 0.6, -0.6, -1.5]} isGhost={isGhost} />
        <mesh position={[0, -0.02, -0.1]} castShadow={!isGhost}>
          <boxGeometry args={[1.82, 0.82, 4.5]} />
          <meshStandardMaterial color={c('#F8FAFC')} roughness={0.2} transparent={transparent} opacity={opacity} />
        </mesh>
        {/* 파랑/빨강 고속열차 사이드 라인 */}
        <mesh position={[0, -0.1, -0.1]}><boxGeometry args={[1.86, 0.22, 4.52]} /><meshStandardMaterial color="#1D4ED8" /></mesh>
        <mesh position={[0, 0.48, -0.25]} castShadow={!isGhost}><boxGeometry args={[1.68, 0.52, 3.85]} /><meshStandardMaterial color="#0F172A" /></mesh>
        {/* 날렵한 유선형 앞코 */}
        <mesh position={[0, 0.24, 2.02]} rotation={[0.55, 0, 0]} castShadow={!isGhost}>
          <boxGeometry args={[1.62, 0.65, 0.85]} />
          <meshStandardMaterial color="#1D4ED8" />
        </mesh>
        <mesh position={[0, -0.15, 2.38]}><boxGeometry args={[1.2, 0.16, 0.06]} /><meshStandardMaterial color="#FEF08A" emissive="#FACC15" emissiveIntensity={0.8} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 8. 횡단보도 신호등 (1×1, 높이 6)
  // --------------------------------------------------------------------------
  if (typeId === 'city_traffic_light') {
    return (
      <group>
        <mesh position={[0, -1.1, 0]}><boxGeometry args={[0.68, 0.18, 0.68]} /><meshStandardMaterial color="#64748B" /></mesh>
        <mesh position={[0, -0.2, 0]} castShadow={!isGhost}><cylinderGeometry args={[0.1, 0.12, 1.85, 12]} /><meshStandardMaterial color="#94A3B8" /></mesh>
        <group position={[0, 0.62, 0.12]}>
          <mesh castShadow={!isGhost}><boxGeometry args={[0.38, 0.95, 0.32]} /><meshStandardMaterial color="#18181B" /></mesh>
          <mesh position={[0, 0.28, 0.17]}><sphereGeometry args={[0.11, 12, 12]} /><meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.8} /></mesh>
          <mesh position={[0, 0, 0.17]}><sphereGeometry args={[0.11, 12, 12]} /><meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.8} /></mesh>
          <mesh position={[0, -0.28, 0.17]}><sphereGeometry args={[0.11, 12, 12]} /><meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.8} /></mesh>
        </group>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 9. 시티 가로등 (1×1, 높이 6)
  // --------------------------------------------------------------------------
  if (typeId === 'city_streetlight') {
    return (
      <group>
        <mesh position={[0, -1.1, 0]}><boxGeometry args={[0.62, 0.18, 0.62]} /><meshStandardMaterial color="#475569" /></mesh>
        <mesh position={[0, -0.05, 0]} castShadow={!isGhost}><cylinderGeometry args={[0.08, 0.11, 2.05, 12]} /><meshStandardMaterial color="#64748B" /></mesh>
        <mesh position={[0, 0.98, 0.25]}><boxGeometry args={[0.12, 0.1, 0.56]} /><meshStandardMaterial color="#475569" /></mesh>
        {/* 노랗게 빛나는 가로등 전구! */}
        <mesh position={[0, 0.88, 0.45]}>
          <sphereGeometry args={[0.18, 14, 14]} />
          <meshStandardMaterial color="#FEF08A" emissive="#FACC15" emissiveIntensity={0.9} />
        </mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 10. 빨간 소화전 (1×1, 높이 3)
  // --------------------------------------------------------------------------
  if (typeId === 'city_hydrant') {
    return (
      <group>
        <mesh position={[0, -0.45, 0]}><cylinderGeometry args={[0.34, 0.38, 0.2, 14]} /><meshStandardMaterial color="#B91C1C" /></mesh>
        <mesh position={[0, -0.02, 0]} castShadow={!isGhost}><cylinderGeometry args={[0.24, 0.26, 0.72, 16]} /><meshStandardMaterial color={c('#E52521')} /></mesh>
        <mesh position={[0, 0.12, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.1, 0.1, 0.68, 12]} /><meshStandardMaterial color="#CBD5E1" /></mesh>
        <mesh position={[0, 0.42, 0]}><sphereGeometry args={[0.24, 14, 12]} /><meshStandardMaterial color={c('#E52521')} /></mesh>
      </group>
    );
  }

  // --------------------------------------------------------------------------
  // 11. 공원 벤치 (2×1, 높이 2)
  // --------------------------------------------------------------------------
  return (
    <group>
      {/* 검은 벤치 다리 */}
      {[-0.74, 0.74].map((x, i) => (
        <mesh key={i} position={[x, -0.18, 0]} castShadow={!isGhost}>
          <boxGeometry args={[0.14, 0.42, 0.68]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
      ))}
      {/* 갈색 나무 앉는 판 + 등받이 */}
      <mesh position={[0, 0.04, 0.06]} castShadow={!isGhost}>
        <boxGeometry args={[1.82, 0.12, 0.56]} />
        <meshStandardMaterial color={c('#92400E')} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.34, -0.22]} rotation={[-0.18, 0, 0]} castShadow={!isGhost}>
        <boxGeometry args={[1.82, 0.46, 0.1]} />
        <meshStandardMaterial color={c('#92400E')} roughness={0.5} />
      </mesh>
    </group>
  );
};
