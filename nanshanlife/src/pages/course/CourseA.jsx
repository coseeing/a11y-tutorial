// 課程詳情頁 A 版（良好）。對照表見 docs/design.md 4.6。

import { Dialog } from '@coseeing/ui'
import { CoursePage } from './CourseParts.jsx'

export default function CourseA() {
  return (
    <CoursePage
      // 切換按鈕作法一：畫面文字不變；aria-label 在「關注講師」「已關注講師」之間切換（✓ 圖示 aria-hidden）。
      // 取消關注時也明確設回 aria-label，不移除屬性
      followProps={(followed) => ({ 'aria-label': followed ? '已關注講師' : '關注講師' })}
      // 切換按鈕作法二：名稱固定是「收藏」，由狀態（已按下／未按下）說出現在的情況
      favoriteProps={(favorited) => ({ 'aria-pressed': favorited })}
      // 原生 <dialog>：開啟時焦點移進對話框，念出標題「確認報名」
      DialogComponent={Dialog}
      announceToast
    />
  )
}
