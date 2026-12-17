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
    const anchors = [...container.querySelectorAll('a')]
    const external = anchors.filter((a) => a.getAttribute('href').startsWith('https://'))
    expect(external).toHaveLength(10)
    for (const a of external) {
      expect(a).toHaveAttribute('target', '_blank')
      expect(a).toHaveAttribute('rel', 'noopener noreferrer')
      expect(a).toHaveAccessibleDescription('開啟新分頁')
    }
    for (const a of anchors.filter((a) => !external.includes(a))) {
      expect(a).not.toHaveAttribute('target')
      expect(a).not.toHaveAttribute('title')
    }
    for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) {
      expect(screen.getByRole('link', { name: new RegExp(`^活動 ${n} 學習單（`) })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/drive\.google\.com\/file\/d\//))
    }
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
    expect(screen.getByRole('link', { name: '雲端 Windows 環境(for mac)操作步驟' })).toHaveAttribute('href', '../cloud-windows/')
    expect(hrefs.slice(1).every((href) => href.startsWith('../'))).toBe(true)
  })

  it('puts the slides with speaker notes first, and keeps them off the student home page', () => {
    const { unmount } = render(<StaffIndexPage />)
    expect(screen.getAllByRole('heading', { level: 2 })[0]).toHaveTextContent('投影片')
    const slides = screen.getAllByRole('link')[0]
    expect(slides).toHaveAccessibleName('課程投影片：含備忘稿（Google 簡報）')
    expect(slides).toHaveAttribute('target', '_blank')
    expect(slides).toHaveAttribute('rel', 'noopener noreferrer')
    expect(slides).toHaveAccessibleDescription('開啟新分頁')
    const href = slides.getAttribute('href')
    expect(href).toContain('docs.google.com/presentation/')
    unmount()
    const { container } = render(<HomePage />)
    expect([...container.querySelectorAll('a')].map((a) => a.getAttribute('href'))).not.toContain(href)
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

describe('cloud Windows guide (/cloud-windows/)', () => {
  it('uses headings, a captioned table, lists and labelled images', async () => {
    const { default: CloudWindowsPage } = await import('./CloudWindowsPage.jsx')
    const { container } = render(<CloudWindowsPage />)
    expect(screen.getByRole('heading', { level: 1, name: '雲端 Windows 環境(for mac)' })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      '開始之前：索取個人主機資訊',
      '前置作業：安裝軟體',
      '操作步驟',
    ])
    const steps = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(steps).toHaveLength(11)
    steps.forEach((text, i) => expect(text).toMatch(new RegExp(`^步驟 ${i + 1}：`)))
    const table = screen.getByRole('table', { name: '個人主機資訊的用途' })
    expect(table.querySelectorAll('th[scope="row"]')).toHaveLength(3)
    expect(screen.getByRole('link', { name: '回課程資料首頁' })).toHaveAttribute('href', '../')
    const external = [...container.querySelectorAll('a[href^="https://"]')]
    expect(external).toHaveLength(6)
    for (const a of external) {
      expect(a).toHaveAttribute('target', '_blank')
      expect(a).toHaveAttribute('rel', 'noopener noreferrer')
      expect(a).toHaveAccessibleDescription('開啟新分頁')
    }
    for (const name of ['Windows App', 'OpenVPN Connect', 'Karabiner-Elements']) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', expect.stringMatching(/^https:\/\//))
    }
    const imgs = [...container.querySelectorAll('img')]
    expect(imgs.length).toBeGreaterThan(0)
    expect(imgs.every((img) => img.getAttribute('alt')?.length > 5)).toBe(true)
  })

  it('entry document has its own title', () => {
    expect(readFileSync('cloud-windows/index.html', 'utf8')).toContain('<title>雲端 Windows 環境(for mac) - 無障礙工作坊課程資料</title>')
  })
})
