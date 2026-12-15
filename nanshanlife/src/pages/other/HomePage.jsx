// 學員首頁（根目錄 /）：練習頁的 logo 與「回教學首頁」都連到這裡。
// 依課程順序列出投影片、各活動學習單與練習頁。不可出現「有問題」「良好」等會透露答案的字樣，
// 也不可連到 /staff/；講師與助教用的完整索引在 /staff/（StaffIndexPage）。
// 本站頁面一律用相對路徑，部署在不同前綴（正式站、GitHub Pages、本機）都能正確連結。

import { Container, Link } from '@coseeing/ui'
import { newTabProps } from '../../site/newTab.js'
import { textLink } from '../../site/styles.js'

const SLIDES_URL =
  'https://docs.google.com/presentation/d/1eqcdB7dSyyr0MXq_TM4uWEj5P0Uec78K1TXQuV11qSE/edit?usp=sharing'

/** 雲端硬碟「a11y 教材內容／share」資料夾中的學習單。 */
const driveFile = (id) => `https://drive.google.com/file/d/${id}/view?usp=sharing`

const ACTIVITIES = [
  { number: 1, links: [{ label: '活動 1 學習單（PDF）', href: driveFile('15jggSxWln3jpwncqVrdzwLaXAanYCixh') }] },
  {
    number: 2,
    links: [
      { label: '活動 2 學習單（PDF）', href: driveFile('14b_VQO-24K4yg2FfgNZF7Ug7DS-HIp8Q') },
      { label: '活動 2 學習單：牆壁圖片（PDF）', href: driveFile('1QfA4NvAXWNkTQSRoQjh97Gjb85vkpmf2') },
    ],
  },
  { number: 3, links: [{ label: '活動 3 學習單（Word）', href: driveFile('1b_tDXG_e3wm1kxSyVoaPOQmQcrCTbVZJ') }] },
  {
    number: 4,
    links: [
      { label: '活動 4 學習單（Word）', href: driveFile('1TS2YJkIzHuxGp-VVwTUan2FQdvdUYVj1') },
      { label: '活動 4 頁面', href: './b/terms/' },
    ],
  },
  {
    number: 5,
    links: [
      { label: '活動 5 學習單（Word）', href: driveFile('1IjCoM8e1Jd0CO3bJfGyvBa4RpmCq2PGw') },
      { label: '活動 5 頁面 B', href: './b/sessions/' },
      { label: '活動 5 頁面 A', href: './a/sessions/' },
    ],
  },
  {
    number: 6,
    links: [
      { label: '活動 6 學習單（Word）', href: driveFile('1D-8FI7-zjE9uSjjky-ipRWIKPAoPAB63') },
      { label: '活動 6 頁面', href: './b/course/' },
    ],
  },
  {
    number: 7,
    links: [
      { label: '活動 7 學習單（Word）', href: driveFile('1rV3cs7O0lC5Tzya0_gx-6GwL_7aJdtfk') },
      { label: '活動 7 頁面', href: './b/trial/' },
    ],
  },
  {
    number: 8,
    links: [
      { label: '活動 8 WAVE 檢測練習', href: './test-demo/' },
      { label: '活動 8 學習單（Word）', href: driveFile('1VJrGy2ahAxHYb7JrnYz75MTFKRviejFm') },
      { label: '活動 8 頁面 - 1', href: './b/test-practice/1/' },
      { label: '活動 8 頁面 - 2', href: './b/test-practice/2/' },
      { label: '活動 8 頁面 - 3', href: './b/test-practice/3/' },
    ],
  },
]

/** 外部資料（投影片、學習單）開新分頁，方便和練習頁對照；站內頁面在同一分頁開啟。 */
const isExternal = (href) => href.startsWith('https://')

function LinkList({ links }) {
  return (
    <ul className="typography-body1 m-0 grid list-disc gap-8 pl-24">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={textLink} {...(isExternal(link.href) ? newTabProps : {})}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default function HomePage() {
  return (
    <main>
      <Container className="grid gap-32 py-40">
        <div className="grid gap-12">
          <h1 className="typography-headline2 m-0 text-teal-PRIMARY">無障礙工作坊課程資料</h1>
          <p className="typography-body1 m-0">
            依課程順序列出投影片、各活動的學習單與練習頁面。練習頁面中的活動與報名皆為教學情境，不會儲存或送出個人資料。
          </p>
        </div>
        <section aria-labelledby="slides-heading" className="grid gap-12">
          <h2 id="slides-heading" className="typography-headline3 m-0 text-teal-PRIMARY">
            投影片
          </h2>
          <LinkList links={[{ label: '課程投影片（Google 簡報）', href: SLIDES_URL }]} />
        </section>
        {ACTIVITIES.map((activity) => (
          <section
            key={activity.number}
            aria-labelledby={`activity-${activity.number}-heading`}
            className="grid gap-12"
          >
            <h2 id={`activity-${activity.number}-heading`} className="typography-headline3 m-0 text-teal-PRIMARY">
              活動 {activity.number}
            </h2>
            <LinkList links={activity.links} />
          </section>
        ))}
        <section aria-labelledby="cloud-windows-heading" className="grid gap-12">
          <h2 id="cloud-windows-heading" className="typography-headline3 m-0 text-teal-PRIMARY">
            雲端 Windows 環境(for mac)
          </h2>
          <LinkList links={[{ label: '雲端 Windows 環境(for mac)操作步驟', href: './cloud-windows/' }]} />
        </section>
      </Container>
    </main>
  )
}
