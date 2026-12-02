import { describe, it, expect, vi } from 'vitest'
import { render, renderHook } from '@testing-library/react'
import { IonMatrixScene } from '../components/IonMatrixScene'
import { ION_DATA } from '../constants'
import { useIonCoexistence } from '../hooks/useIonCoexistence'

function computeCoexistenceConflictsHelper(ionIds: string[]) {
  const { result } = renderHook(() => useIonCoexistence(ionIds))
  return result.current.conflicts
}

describe('IonMatrixScene 中屏场景渲染测试', () => {
  const font = (n: number) => n
  const fe3 = ION_DATA.find((i) => i.id === 'Fe3+')!
  const al3 = ION_DATA.find((i) => i.id === 'Al3+')!
  const na = ION_DATA.find((i) => i.id === 'Na+')!
  const alo2 = ION_DATA.find((i) => i.id === '[Al(OH)4]-')!
  const nh4 = ION_DATA.find((i) => i.id === 'NH4+')!

  it('单离子特征检验模式下应渲染标准 DropperApparatus 与 TestTubeApparatus', () => {
    const onDrop = vi.fn()
    const { container } = render(
      <svg>
        <IonMatrixScene
          mode="single-test"
          selectedIon={fe3}
          selectedReagent={fe3.reagentOptions[0]}
          dropCount={0}
          coexistenceIons={[]}
          conflicts={[]}
          font={font}
          onDropReagent={onDrop}
        />
      </svg>
    )

    const dropper = container.querySelector('.chem-dropper-apparatus')
    expect(dropper).toBeTruthy()

    const testTube = container.querySelector('.chem-test-tube-container')
    expect(testTube).toBeTruthy()

    expect(container.textContent).toContain('胶头滴管垂直悬空于管口上方')
  })

  it('滴加进行时应更新操作按钮并完整展现机理说明（绝不 20 字硬截断）', () => {
    const { container } = render(
      <svg>
        <IonMatrixScene
          mode="single-test"
          selectedIon={al3}
          selectedReagent={al3.reagentOptions[0]}
          dropCount={1}
          coexistenceIons={[]}
          conflicts={[]}
          font={font}
        />
      </svg>
    )

    expect(container.querySelector('.chem-dropper-apparatus')).toBeTruthy()
    expect(container.textContent).toContain('点击继续滴加')
    expect(container.textContent).toContain('生成白色胶状沉淀')
  })

  it('焰色试验模式应隐藏胶头滴管并切换为本生灯与铂丝操作指引', () => {
    const { container } = render(
      <svg>
        <IonMatrixScene
          mode="single-test"
          selectedIon={na}
          selectedReagent={na.reagentOptions[0]}
          dropCount={0}
          coexistenceIons={[]}
          conflicts={[]}
          font={font}
        />
      </svg>
    )

    expect(container.querySelector('.chem-flame-test-scene')).toBeTruthy()
    expect(container.querySelector('.chem-dropper-apparatus')).toBeNull()
    expect(container.textContent).toContain('点击蘸取试样灼烧')
    expect(container.textContent).not.toContain('胶头滴管垂直悬空')
  })

  it('通入 CO₂ 模式应渲染气体导管而非胶头滴管', () => {
    const co2Reagent = alo2.reagentOptions.find((r) => r.id === 'alo2-co2')!
    const { container } = render(
      <svg>
        <IonMatrixScene
          mode="single-test"
          selectedIon={alo2}
          selectedReagent={co2Reagent}
          dropCount={1}
          coexistenceIons={[]}
          conflicts={[]}
          font={font}
        />
      </svg>
    )

    expect(container.querySelector('.chem-gas-delivery-tube')).toBeTruthy()
    expect(container.querySelector('.chem-dropper-apparatus')).toBeNull()
    expect(container.textContent).toContain('继续通入过量 CO₂')
  })

  it('NH₄⁺ 加热阶段应渲染标准 AlcoholLampApparatus 与试纸变蓝标识', () => {
    const { container } = render(
      <svg>
        <IonMatrixScene
          mode="single-test"
          selectedIon={nh4}
          selectedReagent={nh4.reagentOptions[0]}
          dropCount={2}
          coexistenceIons={[]}
          conflicts={[]}
          font={font}
        />
      </svg>
    )

    expect(container.textContent).toContain('酒精灯微热')
    expect(container.textContent).toContain('湿润石蕊试纸变蓝')
  })

  it('共存排斥大容器模式下应渲染标准 BeakerApparatus 并使用规范上下标离子符号', () => {
    const { container } = render(
      <svg>
        <IonMatrixScene
          mode="coexistence-check"
          coexistenceIons={[fe3, al3]}
          conflicts={[]}
          dropCount={0}
          font={font}
        />
      </svg>
    )

    const beaker = container.querySelector('.chem-beaker-container')
    expect(beaker).toBeTruthy()
    expect(container.textContent).toContain('500mL')
    expect(container.textContent).toContain('Fe³⁺')
    expect(container.textContent).toContain('Al³⁺')
  })

  it('氧化还原生成 S↓ 或 MnO₂↓ 沉淀时，共存烧杯应精准显示淡黄色硫或棕褐色 MnO₂ 沉淀而非白色', () => {
    const hPlus = ION_DATA.find((i) => i.id === 'H+')!
    const s2o3 = ION_DATA.find((i) => i.id === 'S2O32-')!
    const s2 = ION_DATA.find((i) => i.id === 'S2-')!
    const mno4 = ION_DATA.find((i) => i.id === 'MnO4-')!
    const cro4 = ION_DATA.find((i) => i.id === 'CrO42-')!
    const na = ION_DATA.find((i) => i.id === 'Na+')!

    const s2o3Conflicts = computeCoexistenceConflictsHelper(['H+', 'S2O32-'])
    const { container: s2o3Container } = render(
      <svg>
        <IonMatrixScene
          mode="coexistence-check"
          coexistenceIons={[hPlus, s2o3]}
          conflicts={s2o3Conflicts}
          dropCount={0}
          font={font}
        />
      </svg>
    )
    expect(s2o3Container.textContent).toContain('淡黄色单质硫沉淀析出')

    const feSConflicts = computeCoexistenceConflictsHelper(['Fe3+', 'S2-'])
    const { container: feSContainer } = render(
      <svg>
        <IonMatrixScene
          mode="coexistence-check"
          coexistenceIons={[fe3, s2]}
          conflicts={feSConflicts}
          dropCount={0}
          font={font}
        />
      </svg>
    )
    expect(feSContainer.textContent).toContain('淡黄色单质硫沉淀析出')

    const mnSConflicts = computeCoexistenceConflictsHelper(['MnO4-', 'S2-'])
    const { container: mnSContainer } = render(
      <svg>
        <IonMatrixScene
          mode="coexistence-check"
          coexistenceIons={[mno4, s2]}
          conflicts={mnSConflicts}
          dropCount={0}
          font={font}
        />
      </svg>
    )
    expect(mnSContainer.textContent).toContain('棕褐色 MnO₂ 等沉淀析出')

    const { container: cro4Container } = render(
      <svg>
        <IonMatrixScene
          mode="coexistence-check"
          coexistenceIons={[na, cro4]}
          conflicts={[]}
          dropCount={0}
          font={font}
        />
      </svg>
    )
    expect(cro4Container.innerHTML).toContain('rgba(234, 179, 8, 0.35)')

    const cu2 = ION_DATA.find((i) => i.id === 'Cu2+')!
    const so3 = ION_DATA.find((i) => i.id === 'SO32-')!
    const zn2 = ION_DATA.find((i) => i.id === 'Zn2+')!
    const mn2 = ION_DATA.find((i) => i.id === 'Mn2+')!
    const co3 = ION_DATA.find((i) => i.id === 'CO32-')!
    const ag = ION_DATA.find((i) => i.id === 'Ag+')!
    const cr2o7 = ION_DATA.find((i) => i.id === 'Cr2O72-')!

    const cuSo3Conflicts = computeCoexistenceConflictsHelper(['Cu2+', 'SO32-'])
    const { container: cuSo3C } = render(
      <svg>
        <IonMatrixScene mode="coexistence-check" coexistenceIons={[cu2, so3]} conflicts={cuSo3Conflicts} dropCount={0} font={font} />
      </svg>
    )
    expect(cuSo3C.textContent).not.toContain('黑色硫化物')

    const znSConflicts = computeCoexistenceConflictsHelper(['Zn2+', 'S2-'])
    const { container: znSC } = render(
      <svg>
        <IonMatrixScene mode="coexistence-check" coexistenceIons={[zn2, s2]} conflicts={znSConflicts} dropCount={0} font={font} />
      </svg>
    )
    expect(znSC.textContent).not.toContain('淡黄色单质硫')
    expect(znSC.textContent).toContain('白色难溶/微溶沉淀析出')

    const mn2SConflicts = computeCoexistenceConflictsHelper(['Mn2+', 'S2-'])
    const { container: mn2SC } = render(
      <svg>
        <IonMatrixScene mode="coexistence-check" coexistenceIons={[mn2, s2]} conflicts={mn2SConflicts} dropCount={0} font={font} />
      </svg>
    )
    expect(mn2SC.textContent).toContain('肉粉色 MnS 沉淀析出')

    const cuCo3Conflicts = computeCoexistenceConflictsHelper(['Cu2+', 'CO32-'])
    const { container: cuCo3C } = render(
      <svg>
        <IonMatrixScene mode="coexistence-check" coexistenceIons={[cu2, co3]} conflicts={cuCo3Conflicts} dropCount={0} font={font} />
      </svg>
    )
    expect(cuCo3C.textContent).toContain('孔雀绿色碱式碳酸铜沉淀析出')

    const agCr2o7Conflicts = computeCoexistenceConflictsHelper(['Ag+', 'Cr2O72-'])
    const { container: agCr2o7C } = render(
      <svg>
        <IonMatrixScene mode="coexistence-check" coexistenceIons={[ag, cr2o7]} conflicts={agCr2o7Conflicts} dropCount={0} font={font} />
      </svg>
    )
    expect(agCr2o7C.textContent).toContain('红褐色 Ag₂Cr₂O₇ 沉淀析出')
  })

  it('分步检验试剂第 1 步完成后应显示真实下一步操作按钮文案而非硬编码过量滴加', () => {
    const so4 = ION_DATA.find((i) => i.id === 'SO42-')!
    const { container } = render(
      <svg>
        <IonMatrixScene
          mode="single-test"
          selectedIon={so4}
          selectedReagent={so4.reagentOptions[0]}
          dropCount={1}
          coexistenceIons={[]}
          conflicts={[]}
          font={font}
        />
      </svg>
    )
    expect(container.textContent).toContain('点击滴加 BaCl₂ 溶液')
    expect(container.textContent).not.toContain('点击继续滴加 (过量)')
  })
})
