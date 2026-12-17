// 工作人員索引頁（/staff/）：列出各範例頁的連結與用途（對應各單元教材的附錄 A）。
// 最上方是含備忘稿的課程投影片；學員首頁放的是不含備忘稿的版本，兩者網址不同。
// 本頁標出 A 版（良好）、B 版（有問題），只給講師與助教使用；學員入口是根目錄的 HomePage。

import { Container, Link, Table } from '@coseeing/ui'
import { newTabProps } from '../../site/newTab.js'
import { textLink } from '../../site/styles.js'

/** 含備忘稿的投影片，只給講師與助教使用，不可放到學員首頁。 */
const STAFF_SLIDES_URL =
  'https://docs.google.com/presentation/d/1WW3pXhwgvv9Cw1D1B7nVX4kVK6xnRVy-hflMEs6YgzA/edit?usp=sharing'

const PAGES = [
  { name: '講師招募活動頁', path: 'instructors', usage: '活動1任務三：視覺呈現與內容結構' },
  { name: '最新消息頁', path: 'news', usage: '活動 4 至活動 7 前後的講解與示範' },
  { name: '服務條款頁', path: 'terms', usage: '活動 4：閱讀服務條款' },
  { name: '課程場次頁', path: 'sessions', usage: '活動 5：查詢課程場次' },
  { name: '課程詳情頁', path: 'course', usage: '活動 6：收藏與報名課程' },
  { name: '預約試聽頁', path: 'trial', usage: '活動 7：預約試聽' },
  { name: '活動導覽／海報', path: 'test-practice/1', usage: '活動 8：WAVE 檢測練習（第 1 頁）' },
  { name: '課程內容／表格', path: 'test-practice/2', usage: '活動 8：WAVE 檢測練習（第 2 頁）' },
  { name: '行前提醒／報名資料', path: 'test-practice/3', usage: '活動 8：WAVE 檢測練習（第 3 頁）' },
]

const COLUMNS = [
  { key: 'name', label: '頁面' },
  { key: 'a', label: 'A 版（良好）' },
  { key: 'b', label: 'B 版（有問題）' },
  { key: 'usage', label: '用途' },
]

// 顯示完整網址（依實際部署位置產生，例如 https://accessibility.coseeing.org/a11y-tutorial/11512-nanshanlife/a/news/），
// 講師可以直接複製給學員。
function PageLink({ href }) {
  return (
    <Link href={href} className={`${textLink} break-all`}>
      {new URL(href, window.location.href).href}
    </Link>
  )
}

const rows = PAGES.map((page) => ({
  name: page.name,
  a: <PageLink href={`../a/${page.path}/`} />,
  b: <PageLink href={`../b/${page.path}/`} />,
  usage: page.usage,
}))

export default function StaffIndexPage() {
  return (
    <main>
      <Container className="grid gap-24 py-40">
        <h1 className="typography-headline2 m-0 text-teal-PRIMARY">工作人員索引｜工作坊範例</h1>
        <section aria-labelledby="staff-slides-heading" className="grid gap-12">
          <h2 id="staff-slides-heading" className="typography-headline3 m-0 text-teal-PRIMARY">
            投影片
          </h2>
          <Link href={STAFF_SLIDES_URL} className={`${textLink} justify-self-start`} {...newTabProps}>
            課程投影片：含備忘稿（Google 簡報）
          </Link>
        </section>
        <p className="typography-body1 m-0">
          活動 1～7 使用虛構網站「好好學」線上課程平台，活動 8 使用「週末修繕工作坊」。每個頁面都有 A 版（良好）與 B 版（有問題），兩版外觀與文字相同，差異包含輔助科技讀到的資訊，以及活動 8 的文字對比。
        </p>
        <Table
          columns={COLUMNS}
          rows={rows}
          className="[&_tbody>tr>td:first-child]:whitespace-nowrap [&_tbody>tr>td]:box-content [&_tbody>tr>td]:pt-[12px]"
        />
        <p className="typography-body2 m-0 text-teal-300">
          例外：講師招募活動頁另有狀態文字、操作指示、下載按鈕的可見文字，以及放大與窄視窗時的排版差異；B 版的消息來源連結與消費者保護法連結，畫面上也顯示完整網址；B 版的表單出錯時只有紅框，沒有錯誤文字。輔助頁：
          <Link href="../notice/" className={textLink}>
            主辦單位公告
          </Link>
          、
          <Link href="../done/" className={textLink}>
            註冊完成
          </Link>
          。
        </p>
        <section aria-labelledby="wave-practice-heading" className="grid gap-12">
          <h2 id="wave-practice-heading" className="typography-headline3 m-0 text-teal-PRIMARY">
            WAVE 檢測練習
          </h2>
          <p className="typography-body1 m-0">
            使用志工活動介紹與報名頁，練習 WAVE 的六大分類、定位元素與判讀檢測結果。
          </p>
          <Link href="../test-demo/" className={`${textLink} justify-self-start`}>
            開始 WAVE 檢測練習
          </Link>
        </section>
        <section aria-labelledby="cloud-windows-heading" className="grid gap-12">
          <h2 id="cloud-windows-heading" className="typography-headline3 m-0 text-teal-PRIMARY">
            雲端 Windows 環境(for mac)
          </h2>
          <Link href="../cloud-windows/" className={`${textLink} justify-self-start`}>
            雲端 Windows 環境(for mac)操作步驟
          </Link>
        </section>
      </Container>
    </main>
  )
}
