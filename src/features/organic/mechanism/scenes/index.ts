import type { MechanismSceneProps } from '../types'
import { EsterificationScene } from './EsterificationScene'
import { AlkeneAdditionScene } from './AlkeneAdditionScene'
import { AlcoholOxidationScene } from './AlcoholOxidationScene'
import { EliminationScene } from './EliminationScene'
import { PeptideBondScene } from './PeptideBondScene'
import { PhenolFormaldehydeScene } from './PhenolFormaldehydeScene'
import { AlcoholDehydrationScene } from './AlcoholDehydrationScene'
import { AromaticConditionScene } from './AromaticConditionScene'
import { AlkeneOxidationScene } from './AlkeneOxidationScene'
import { NitrogenPolymerCleavageScene } from './NitrogenPolymerCleavageScene'
import { AldehydeRedoxScene } from './AldehydeRedoxScene'
import { AlkaneAlkyneScene } from './AlkaneAlkyneScene'

export type SceneRenderer = React.FC<MechanismSceneProps & Record<string, unknown>>

export const scenes: Record<number, SceneRenderer> = {
  0: AlkeneAdditionScene as SceneRenderer,
  1: EliminationScene as unknown as SceneRenderer,
  2: AlcoholOxidationScene as unknown as SceneRenderer,
  3: EsterificationScene as unknown as SceneRenderer,
  4: PhenolFormaldehydeScene as SceneRenderer,
  5: PeptideBondScene as SceneRenderer,
  6: AlcoholDehydrationScene as unknown as SceneRenderer,
  7: AromaticConditionScene as unknown as SceneRenderer,
  8: AlkeneOxidationScene as unknown as SceneRenderer,
  9: NitrogenPolymerCleavageScene as unknown as SceneRenderer,
  10: AldehydeRedoxScene as unknown as SceneRenderer,
  11: AlkaneAlkyneScene as unknown as SceneRenderer,
}

export {
  EsterificationScene,
  AlkeneAdditionScene,
  AlcoholOxidationScene,
  EliminationScene,
  PeptideBondScene,
  PhenolFormaldehydeScene,
  AlcoholDehydrationScene,
  AromaticConditionScene,
  AlkeneOxidationScene,
  NitrogenPolymerCleavageScene,
  AldehydeRedoxScene,
  AlkaneAlkyneScene,
}
