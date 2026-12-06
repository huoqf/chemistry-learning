import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { RelatedKnowledgeSection } from '../RelatedKnowledgeSection'
import { getKnowledgeNode } from '@/data/knowledgeTree'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

describe('RelatedKnowledgeSection 统一关联教材节点组件测试', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  it('通过 knowledgeIds 渲染标题、章节信息，且零 .truncate 样式', () => {
    const { container } = render(
      <MemoryRouter>
        <RelatedKnowledgeSection
          knowledgeIds={['titration', 'unknown-fallback-id']}
          title="关联高考教材知识节点"
        />
      </MemoryRouter>,
    )

    expect(container.textContent).toContain('关联高考教材知识节点')
    expect(container.textContent).toContain('unknown-fallback-id')
    expect(container.querySelectorAll('.truncate').length).toBe(0)

    const titrationNode = getKnowledgeNode('titration')
    expect(titrationNode).toBeDefined()
    expect(container.textContent).toContain(titrationNode!.title)
  })

  it('点击有 animationIds 的节点跳转 /animation/:id，无 animationIds 回退 /', () => {
    const titrationNode = getKnowledgeNode('titration')!
    const nodeWithAnim = {
      ...titrationNode,
      id: 'with-anim-node',
      title: '有动画节点',
      animationIds: ['demo-anim-1'],
    }
    const nodeWithoutAnim = {
      ...titrationNode,
      id: 'no-anim-node',
      title: '无动画回退测试节点',
      animationIds: [],
    }
    const { getAllByRole } = render(
      <MemoryRouter>
        <RelatedKnowledgeSection
          nodes={[nodeWithAnim, nodeWithoutAnim]}
          subtitle="直达微观场景"
        />
      </MemoryRouter>,
    )

    const buttons = getAllByRole('button')
    expect(buttons.length).toBe(2)
    expect(buttons[0].textContent).toContain('动画')
    expect(buttons[1].textContent).toContain('目录')

    fireEvent.click(buttons[0])
    expect(mockNavigate).toHaveBeenCalledWith('/animation/demo-anim-1')

    fireEvent.click(buttons[1])
    expect(mockNavigate).toHaveBeenCalledWith('/')
  })

  it('空列表时安全返回 null 不渲染空卡片', () => {
    const { container } = render(
      <MemoryRouter>
        <RelatedKnowledgeSection knowledgeIds={[]} />
      </MemoryRouter>,
    )
    expect(container.firstChild).toBeNull()
  })
})
