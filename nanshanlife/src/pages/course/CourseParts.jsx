// 課程詳情頁 A、B 兩版共用的區塊。兩版不同的部分由參數傳入。

import { Button } from '@coseeing/ui'
import { useState } from 'react'
import { InfoList } from '../../site/FormField.jsx'
import { FollowedIcon, HeartIcon } from '../../site/icons.jsx'
import { PageTitle, SiteLayout } from '../../site/SiteLayout.jsx'
import { smallGreenStrokeButton } from '../../site/styles.js'
import { ToastHost, useToast } from '../../site/toast.jsx'
import { COURSE, ENROLL_SUMMARY, TOAST_ENROLLED, TOAST_FAVORITED, TOAST_UNFAVORITED } from './data.js'

/**
 * 整個課程詳情頁。
 * - followProps：(followed) => 給「關注講師」按鈕的無障礙屬性（A 版 aria-label 在「關注講師」「已關注講師」之間切換，B 版沒有）
 * - favoriteProps：(favorited) => 給「收藏」按鈕的無障礙屬性
 * - DialogComponent：({ open, onClose, title, actions, children }) => JSX
 *   （A 版 DS Dialog，B 版 FakeDialog）
 * - announceToast：toast 出現時要不要讓螢幕閱讀器念出（A 版 true，B 版 false）
 */
export function CoursePage({ followProps, favoriteProps, DialogComponent, announceToast }) {
  const [favorited, setFavorited] = useState(false)
  const [enrollOpen, setEnrollOpen] = useState(false)
  const [toast, showToast] = useToast()

  const toggleFavorite = () => {
    showToast(favorited ? TOAST_UNFAVORITED : TOAST_FAVORITED)
    setFavorited(!favorited)
  }

  // 報名後按鈕刻意不變（不改成「已報名」）：報名成功只靠 toast 告知，
  // 這樣才聽得出 toast 有沒有念出來。
  const confirmEnroll = () => {
    setEnrollOpen(false)
    showToast(TOAST_ENROLLED)
  }

  return (
    <>
      <SiteLayout>
        <PageTitle>{COURSE.title}</PageTitle>
        <p className="typography-body1 m-0">{COURSE.intro}</p>

        {/* 「我要報名」和「收藏」放在一起、在課程資訊之前：DOM 上離頁尾的 dialog、toast 比較遠，
            瀏覽模式下不會往下按幾下方向鍵就碰巧讀到，才聽得出 dialog 焦點、toast 有沒有問題。 */}
        <div className="mt-20 flex flex-wrap items-center gap-12">
          {/* 畫面上文字固定是「收藏」，按下後只有愛心變成實心的紅色。 */}
          <button
            type="button"
            className={`${smallGreenStrokeButton} gap-8`}
            onClick={toggleFavorite}
            {...favoriteProps(favorited)}
          >
            <HeartIcon filled={favorited} className={favorited ? 'text-red-PRIMARY' : undefined} />
            收藏
          </button>
          <Button variant="primary" theme="light" onClick={() => setEnrollOpen(true)}>
            我要報名
          </Button>
        </div>

        <section className="mt-32 rounded-24 border border-bg-warm-gray bg-neutral-white px-20 py-20 tablet:px-24 tablet:py-24">
          <h2 className="typography-headline4 m-0 mb-12 text-teal-700">課程資訊</h2>
          <InfoList items={COURSE.info} />
          {/* B2 活動 6 任務 1：關注這門課的講師（切換按鈕作法一：名稱改變） */}
          <div className="mt-16">
            <FollowTeacherButton a11yProps={followProps} />
          </div>
        </section>
      </SiteLayout>

      <DialogComponent
        open={enrollOpen}
        onClose={() => setEnrollOpen(false)}
        title="確認報名"
        actions={
          <>
            <Button variant="small" theme="greenStroke" onClick={() => setEnrollOpen(false)}>
              取消
            </Button>
            <Button variant="small" theme="dark" onClick={confirmEnroll}>
              確認報名
            </Button>
          </>
        }
      >
        <InfoList items={ENROLL_SUMMARY} />
      </DialogComponent>

      <ToastHost toast={toast} announce={announceToast} />
    </>
  )
}

/**
 * 「關注講師」切換按鈕（切換按鈕作法一：名稱改變），作法同最新消息頁的「關注講者」。
 * 畫面文字一直是「關注講師」，按下後前面多一個 ✓ 圖示（aria-hidden），畫面上不顯示「已」。
 * 按鈕沒有 aria-pressed：
 * - A 版：aria-label 在「關注講師」「已關注講師」之間切換，名稱改變，NVDA 當下念出
 *   （取消關注時也明確設回 aria-label，不移除屬性，NVDA 瀏覽模式才會即時更新）
 * - B 版：沒有 aria-label，名稱一直是畫面文字「關注講師」，按下後沒有任何念出
 */
function FollowTeacherButton({ a11yProps }) {
  const [followed, setFollowed] = useState(false)
  return (
    <button
      type="button"
      className={`${smallGreenStrokeButton} gap-4`}
      onClick={() => setFollowed((v) => !v)}
      {...a11yProps(followed)}
    >
      {followed ? <FollowedIcon /> : null}
      關注講師
    </button>
  )
}
