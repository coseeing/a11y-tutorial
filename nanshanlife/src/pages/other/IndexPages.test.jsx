import { readFileSync } from 'node:fs'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import HomePage from './HomePage.jsx'
import StaffIndexPage from './StaffIndexPage.jsx'

describe('student home page (/)', () => {
  it('lists slides first, then each activity in order', () => {
    render(<HomePage />)
    expect(screen.getByRole('heading', { level: 1, name: '無障礙工作坊課程資料' })).toBeInTheDocument()
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(headings).toEqual(['投影片', ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `活動 ${n}`)])
    expect(screen.getAllByRole('link')[0]).toHaveAttribute('href', expect.stringContaining('docs.google.com/presentation/'))
  })

  it('links to site pages relatively and does not reveal answers', () => {
    const { container } = render(<HomePage />)
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'))
    const local = hrefs.filter((href) => !href.startsWith('https://'))
    expect(local).toEqual([
      './b/terms/',
      './b/sessions/',
      './a/sessions/',
      './b/course/',
      './b/trial/',
      './test-demo/',
      './b/test-practice/1/',
      './b/test-practice/2/',
      './b/test-practice/3/',
    ])
    for (const n of [1, 2, 3, 4, 5, 6, 7]) {
      expect(screen.getByRole('link', { name: new RegExp(`^活動 ${n} 學習單（`) })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/drive\.google\.com\/file\/d\//))
    }
    expect(screen.queryByRole('link', { name: /活動 8 學習單/ })).toBeNull()
    expect(container.textContent).not.toMatch(/有問題|良好|工作人員/)
    expect(hrefs.some((href) => href.includes('staff'))).toBe(false)
  })
})

describe('staff index page (/staff/)', () => {
  it('links one level up to every A/B page and helper page', () => {
    const { container } = render(<StaffIndexPage />)
    expect(screen.getByRole('heading', { level: 1, name: '工作人員索引｜工作坊範例' })).toBeInTheDocument()
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'))
    expect(hrefs).toContain('../a/news/')
    expect(hrefs).toContain('../b/test-practice/1/')
    expect(hrefs).toContain('../notice/')
    expect(hrefs).toContain('../done/')
    expect(hrefs).toContain('../test-demo/')
    expect(hrefs.every((href) => href.startsWith('../'))).toBe(true)
  })

  it('entry documents carry the right titles and robots settings', () => {
    const staff = readFileSync('staff/index.html', 'utf8')
    expect(staff).toContain('<title>工作人員索引｜工作坊範例</title>')
    expect(staff).toMatch(/<meta name="robots" content="noindex[^"]*"/)
    const home = readFileSync('index.html', 'utf8')
    expect(home).toContain('<title>無障礙工作坊課程資料</title>')
    expect(home).not.toContain('noindex')
  })
})
