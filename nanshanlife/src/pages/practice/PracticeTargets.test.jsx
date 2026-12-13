import { readFileSync } from 'node:fs'
import { render, screen } from '@testing-library/react'
import { computeAccessibleName } from 'dom-accessibility-api'
import { describe, expect, it } from 'vitest'
import userEvent from '@testing-library/user-event'
import NavigationPracticePage from './NavigationPracticePage.jsx'
import HeadingsPracticePage from './HeadingsPracticePage.jsx'
import RemindersPracticePage from './RemindersPracticePage.jsx'

for (const variant of ['b', '']) {
  describe(`WAVE practice targets (${variant || 'legacy'})`, () => {
    it('page 1 has an unnamed link, missing image alt and adjacent repeated destinations', () => {
      const { container } = render(<NavigationPracticePage variant={variant} />)
      expect(computeAccessibleName(container.querySelector('#practice-course-link'))).toBe('')
      expect(screen.getByRole('link', { name: '前往交通資訊' })).toHaveAttribute('href', '#workshop-travel')
      expect(container.querySelector('#practice-poster')).not.toHaveAttribute('alt')
      const links = container.querySelectorAll('#practice-news-links a')
      expect(links).toHaveLength(2)
      expect(links[0].getAttribute('href')).toBe(links[1].getAttribute('href'))
      expect(container.querySelector('#practice-page-heading')).toHaveTextContent('週末修繕工作坊')
    })
    it('page 2 has skipped heading, afternoon layout table and suspicious alt', () => {
      const { container } = render(<HeadingsPracticePage variant={variant} />)
      expect(screen.getByRole('heading', { name: '當天會做什麼', level: 4 })).toBeInTheDocument()
      expect(container.querySelector('#practice-morning-table th')).not.toBeNull()
      expect(container.querySelector('#practice-afternoon-table th')).toBeNull()
      expect(container.querySelector('#practice-organizer-logo')).toHaveAttribute('alt', 'image')
      expect(container.querySelector('#practice-venue-frame')).toHaveAttribute('title', '活動中心位置示意')
    })
    it('page 3 keeps low contrast on the check-in note and the name field unnamed', () => {
      const { container } = render(<RemindersPracticePage variant={variant} />)
      expect(container.querySelector('#practice-checkin-note')).toHaveStyle({ color: '#b0b0b0', backgroundColor: '#ffffff' })
      expect(computeAccessibleName(container.querySelector('#practice-name'))).toBe('')
      expect(screen.getByRole('textbox', { name: '電子信箱' })).toHaveAccessibleDescription('僅用於通知課程異動。')
      expect(container.querySelector('#practice-contact-help')).toHaveStyle({ color: '#1f4147', backgroundColor: '#eeeeee' })
      expect(container.querySelector('#practice-skills legend')).toHaveTextContent('想學的技能')
    })
  })
}

describe('WAVE practice comparison and interaction', () => {
  it('A fixes page 1 names and images, and combines repeated destinations', () => {
    const { container } = render(<NavigationPracticePage variant="a" />)
    expect(computeAccessibleName(container.querySelector('#practice-course-link'))).toBe('前往課程內容')
    expect(container.querySelector('#practice-course-link')).toHaveAttribute('href', expect.stringContaining('/a/test-practice/2/'))
    expect(container.querySelector('#practice-poster').getAttribute('alt')).toContain('09:30–15:30')
    expect(container.querySelectorAll('#practice-news-links a')).toHaveLength(1)
    expect(container.querySelector('#practice-news-links a').getAttribute('href')).toContain('#practice-sessions')
    expect(container.querySelector('#practice-news-links a').getAttribute('href')).not.toBe(container.querySelector('#practice-course-link').getAttribute('href'))
  })
  it('A fixes heading hierarchy, table semantics and organizer alternative', () => {
    const { container } = render(<HeadingsPracticePage variant="a" />)
    expect(screen.getByRole('heading', { name: '當天會做什麼', level: 3 })).toBeInTheDocument()
    expect(container.querySelector('#practice-afternoon-table th')).not.toBeNull()
    expect(container.querySelector('#practice-organizer-logo')).toHaveAttribute('alt', 'Coseeing')
  })
  it('A fixes text contrast, field label and description association', () => {
    const { container } = render(<RemindersPracticePage variant="a" />)
    expect(container.querySelector('#practice-checkin-note')).toHaveStyle({ color: '#1f4147' })
    expect(screen.getByRole('textbox', { name: '姓名' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: '電子信箱' })).toHaveAccessibleDescription('僅用於通知課程異動。')
    expect(screen.getByRole('link', { name: '回到活動導覽' })).toHaveAttribute('href', expect.stringContaining('/a/test-practice/1/'))
  })
  it('entry documents retain meaningful titles, with language missing only for the page 3 exercise', () => {
    for (const prefix of ['a/', 'b/', '']) {
      for (const page of [1, 2, 3]) {
        const html = readFileSync(`${prefix}test-practice/${page}/index.html`, 'utf8')
        if (page === 3 && prefix !== 'a/') {
          expect(html).not.toMatch(/<html\b[^>]*\blang\s*=/)
        } else {
          expect(html).toMatch(/<html\s+lang="zh-Hant"/)
        }
        expect(html).toMatch(/<title>[^<\s][^<]+<\/title>/)
      }
    }
  })
  it('keeps tabs, summary and registration working', async () => {
    const user = userEvent.setup()
    const classes = render(<HeadingsPracticePage variant="b" />)
    await user.click(screen.getByRole('tab', { name: '下午場' }))
    expect(screen.getByRole('cell', { name: '衣物修補' })).toBeVisible()
    await user.click(document.getElementById('practice-summary-button'))
    expect(screen.getByRole('status')).toHaveTextContent('木製品修繕與衣物修補')
    classes.unmount()
    render(<RemindersPracticePage variant="b" />)
    await user.type(document.getElementById('practice-name'), '練習學員')
    await user.type(screen.getByRole('textbox', { name: '電子信箱' }), 'student@example.com')
    await user.click(screen.getByRole('checkbox', { name: '我已確認報到資訊與要帶的物品' }))
    await user.click(screen.getByRole('button', { name: '送出模擬報名' }))
    expect(screen.getByRole('status')).toHaveTextContent('已完成模擬報名。')
  })
})
