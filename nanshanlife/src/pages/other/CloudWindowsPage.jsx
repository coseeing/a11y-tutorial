// 雲端 Windows 環境(for mac)說明頁（/cloud-windows/）：工作人員索引頁 /staff/ 最底部連到這裡，學員首頁不放連結。
// 講師可能把本頁網址直接發給使用 Mac 的學員，所以「回課程資料首頁」連到學員首頁，不可連到 /staff/。
// 內容來自 Google 文件「雲端 windows 環境」的「學員操作步驟」分頁。
// 截圖放在 public/cloud-windows/，第 9 張已遮蔽 Apple 帳號姓名。

import { Container, Link } from '@coseeing/ui'
import { appPath } from '../practice/paths.js'
import { newTabProps } from '../../site/newTab.js'
import { textLink } from '../../site/styles.js'

const VMS_URL = 'https://vms.coseeing.org/'
const OVPN_URL = 'https://drive.google.com/file/d/1L4ftgjFEO2Qv4Be3TlfT5LHkOk0eRPhr/view?usp=sharing'

const SOFTWARE = [
  {
    name: 'Windows App',
    href: 'https://learn.microsoft.com/en-us/windows-app/get-started-connect-devices-desktops-apps?tabs=windows-avd%2Cwindows-w365%2Cwindows-devbox%2Cmacos-rds%2Cmacos-pc&pivots=remote-pc#connect-to-a-remote-pc',
    purpose: '遠端連線到 Windows 主機',
  },
  { name: 'OpenVPN Connect', href: 'https://openvpn.net/client/', purpose: '連上課程 VPN' },
  {
    name: 'Karabiner-Elements',
    href: 'https://karabiner-elements.pqrs.org/',
    purpose: '把 Caps Lock 鍵改成 Insert 鍵',
  },
]

const HOST_INFO = [
  { item: '主機管理平台帳號密碼', use: '登入 Windows VM 管理平台', step: '步驟 1' },
  { item: 'Instance ID', use: '查詢並開啟自己的主機', step: '步驟 2' },
  { item: 'Windows 主機帳號密碼', use: '連線到 Windows 主機時輸入', step: '步驟 9' },
]

const h2 = 'typography-headline3 m-0 text-teal-PRIMARY'
const h3 = 'typography-headline4 m-0 text-teal-700'
const body = 'typography-body1 m-0'
const orderedList = 'typography-body1 m-0 grid list-decimal gap-8 pl-24'

function Shot({ file, alt, width, height }) {
  return (
    <img
      src={appPath(`/cloud-windows/${file}`)}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      className="h-auto w-full max-w-[60rem] rounded-8 border border-neutral-light-gray"
    />
  )
}

function Step({ number, title, children }) {
  return (
    <section aria-labelledby={`step-${number}-heading`} className="grid gap-12">
      <h3 id={`step-${number}-heading`} className={h3}>
        步驟 {number}：{title}
      </h3>
      {children}
    </section>
  )
}

export default function CloudWindowsPage() {
  return (
    <main>
      <Container className="grid gap-40 py-40">
        <div className="grid gap-12">
          <p className="typography-body1 m-0">
            <Link href="../" className={textLink}>
              回課程資料首頁
            </Link>
          </p>
          <h1 className="typography-headline2 m-0 text-teal-PRIMARY">雲端 Windows 環境(for mac)</h1>
          <p className={body}>
            課程使用雲端上的 Windows 主機。本頁說明如何從 Mac 開啟主機並連線，活動結束後也請記得關閉主機。
          </p>
        </div>

        <section aria-labelledby="host-info-heading" className="grid gap-12">
          <h2 id="host-info-heading" className={h2}>
            開始之前：索取個人主機資訊
          </h2>
          <p className={body}>
            請先向工作人員索取「個人主機資訊」文件，操作過程會用到其中三項資訊：
          </p>
          <div className="w-full overflow-x-auto rounded-[1.2rem] border border-neutral-light-gray bg-neutral-white px-20 py-16">
            <table className="w-full border-collapse">
              <caption className="typography-strong1 pb-8 text-left text-teal-700">個人主機資訊的用途</caption>
              <thead>
                <tr className="border-b border-neutral-light-gray">
                  {['資訊', '用途', '使用步驟'].map((label) => (
                    <th key={label} scope="col" className="typography-strong1 py-8 pr-24 text-left text-teal-700 last:pr-0">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HOST_INFO.map((row) => (
                  <tr key={row.item}>
                    <th scope="row" className="typography-body2 py-8 pr-24 text-left font-normal text-teal-500">
                      {row.item}
                    </th>
                    <td className="typography-body2 py-8 pr-24 text-teal-700">{row.use}</td>
                    <td className="typography-body2 py-8 text-teal-700">{row.step}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="software-heading" className="grid gap-12">
          <h2 id="software-heading" className={h2}>
            前置作業：安裝軟體
          </h2>
          <p className={body}>請先在 Mac 上安裝以下三個軟體：</p>
          <ul className="typography-body1 m-0 grid list-disc gap-8 pl-24">
            {SOFTWARE.map((app) => (
              <li key={app.name}>
                <Link href={app.href} className={textLink} {...newTabProps}>
                  {app.name}
                </Link>
                ：{app.purpose}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="steps-heading" className="grid gap-32">
          <div className="grid gap-12">
            <h2 id="steps-heading" className={h2}>
              操作步驟
            </h2>
            <p className={body}>安裝完上述軟體後，請依照以下步驟操作。</p>
          </div>

          <Step number={1} title="登入 Windows VM 管理平台">
            <p className={body}>
              前往{' '}
              <Link href={VMS_URL} className={textLink} {...newTabProps}>
                Windows VM 管理平台（vms.coseeing.org）
              </Link>
              ，輸入主機管理平台帳號密碼登入。
            </p>
            <Shot
              file="01-vms-login.webp"
              width={1200}
              height={780}
              alt="Windows VM 管理平台登入頁，有「帳號」與「密碼」欄位和「登入」按鈕。"
            />
          </Step>

          <Step number={2} title="查詢並開啟主機">
            <ol className={orderedList}>
              <li>在「查詢 VM」的「輸入 Instance ID」欄位輸入 Instance ID，按下「查詢」。</li>
              <li>查詢到主機資訊後，按下「啟動」按鈕開機。</li>
              <li>確認狀態變成 running。若狀態不是 running，請重新整理頁面，或重新查詢 VM 確認。</li>
            </ol>
            <Shot
              file="02-vms-search.webp"
              width={1072}
              height={782}
              alt="登入後的管理平台，「查詢 VM」區有「輸入 Instance ID」欄位與「查詢」按鈕。"
            />
            <Shot
              file="03-vms-stopped.webp"
              width={1118}
              height={1388}
              alt="查詢結果列出主機名稱 windows-a11y-test、Instance ID、Private IPv4，狀態為 stopped，下方有「啟動 windows-a11y-test」按鈕。"
            />
            <Shot
              file="04-vms-running.webp"
              width={1200}
              height={1531}
              alt="開機後狀態變成 running，按鈕變成「停止 windows-a11y-test」。"
            />
          </Step>

          <Step number={3} title="匯入 VPN 設定並連線">
            <ol className={orderedList}>
              <li>
                下載 VPN 設定檔：
                <Link href={OVPN_URL} className={textLink} {...newTabProps}>
                  course-vpn.ovpn（Google 雲端硬碟）
                </Link>
                。
              </li>
              <li>開啟 OpenVPN Connect，按下「Upload File」，匯入剛才下載的 .ovpn 檔。</li>
              <li>按下「Connect」（連線）。</li>
            </ol>
            <Shot
              file="05-ovpn-file.webp"
              width={1200}
              height={611}
              alt="Google 雲端硬碟「windows環境」資料夾中的 course-vpn.ovpn 檔案。"
            />
            <div className="flex flex-wrap gap-16">
              <div className="w-[min(100%,20rem)]">
                <Shot
                  file="06-openvpn-upload.webp"
                  width={408}
                  height={687}
                  alt="OpenVPN Connect 首頁，箭頭指向下方的「Upload File」按鈕。"
                />
              </div>
              <div className="w-[min(100%,20rem)]">
                <Shot
                  file="07-openvpn-connect.webp"
                  width={402}
                  height={684}
                  alt="匯入後顯示 server.coseeing.org 設定檔與「Ready to connect」，箭頭指向「Connect」按鈕。"
                />
              </div>
            </div>
          </Step>

          <Step number={4} title="允許 Karabiner 的系統權限">
            <ol className={orderedList}>
              <li>打開 System Settings（系統設定）。</li>
              <li>
                依序點選 Privacy &amp; Security（隱私權與安全性）、Accessibility（輔助使用），啟用 Karabiner 相關的項目。
              </li>
              <li>
                依序點選 General（一般）、Login Items &amp; Extensions（登入項目與延伸功能），啟用 Karabiner 相關的項目。
              </li>
            </ol>
            <Shot
              file="08-macos-accessibility.webp"
              width={1168}
              height={670}
              alt="系統設定「隱私權與安全性」的「輔助使用」清單，Karabiner-Core-Service 的開關已開啟。"
            />
            <Shot
              file="09-macos-login-items.webp"
              width={1126}
              height={882}
              alt="系統設定「一般」的「登入項目與延伸功能」，App 背景活動中 Karabiner-Elements Non-Privileged Agents v2 與 Karabiner-Elements Privileged Daemons v2 的開關已開啟。"
            />
          </Step>

          <Step number={5} title="把 Caps Lock 鍵設定成 Insert 鍵">
            <p className={body}>開啟 Karabiner-Elements，把 caps_lock 按鍵的功能設定成 insert。</p>
            <Shot
              file="10-karabiner-capslock.webp"
              width={1198}
              height={800}
              alt="Karabiner-Elements 設定的 Simple Modifications 頁面，For all devices 下有一列設定：caps_lock 對應到 insert。"
            />
          </Step>

          <Step number={6} title="在 Windows App 新增裝置">
            <ol className={orderedList}>
              <li>開啟 Windows App，按下工具列的「+」。</li>
              <li>選擇「Add PC」，新增裝置。</li>
            </ol>
            <Shot
              file="11-windows-app-add-pc.webp"
              width={1200}
              height={627}
              alt="Windows App 的 Devices 頁面，按下工具列的「+」後展開選單，標示出選單中的「Add PC」。"
            />
          </Step>

          <Step number={7} title="輸入主機的 Private IPv4">
            <ol className={orderedList}>
              <li>回到管理平台，複製步驟 2 查詢結果中的 Private IPv4。</li>
              <li>在 Add PC 視窗的「PC name」欄位貼上 Private IPv4，按下右下角的「Add」（新增）。</li>
            </ol>
            <Shot
              file="12-vms-private-ip.webp"
              width={680}
              height={724}
              alt="管理平台的查詢結果，標示出 Private IPv4 欄位。"
            />
            <Shot
              file="13-windows-app-pc-name.webp"
              width={1014}
              height={1098}
              alt="Add PC 視窗，箭頭指向「PC name」欄位，欄位提示文字為 Host name or IP address，右下角有「Add」按鈕。"
            />
          </Step>

          <Step number={8} title="連線到主機">
            <p className={body}>在新增的裝置上按下「三個點」的按鈕，從選單中選擇「Connect」（連線）。</p>
            <Shot
              file="14-windows-app-connect.webp"
              width={1200}
              height={692}
              alt="Saved Devices 中的 PC Connection 卡片，按下右上角三個點的按鈕後展開選單，第一項是「Connect」。"
            />
          </Step>

          <Step number={9} title="輸入 Windows 主機帳號密碼">
            <p className={body}>在「Enter Your Credentials」對話框輸入 Windows 主機帳號密碼。</p>
            <Shot
              file="15-windows-app-credentials.webp"
              width={1200}
              height={688}
              alt="Enter Your Credentials 對話框，有 Username 與 Password 欄位，以及「Cancel」和「Continue」按鈕。"
            />
          </Step>

          <Step number={10} title="完成連線">
            <p className={body}>
              出現憑證提示時按下「Continue」（繼續），即完成 Windows 主機連線，可以開始操作。
            </p>
            <Shot
              file="16-windows-app-certificate.webp"
              width={1200}
              height={695}
              alt="憑證提示對話框，說明憑證無法驗證並詢問是否繼續，箭頭指向右下角的「Continue」按鈕。"
            />
          </Step>

          <Step number={11} title="活動結束後關閉主機">
            <p className={body}>
              活動結束後，回到
              <Link href={VMS_URL} className={textLink} {...newTabProps}>
                Windows VM 管理平台
              </Link>
              ，按下「停止」按鈕關閉主機。
            </p>
            <Shot
              file="04-vms-running.webp"
              width={1200}
              height={1531}
              alt="管理平台的查詢結果，狀態為 running，下方有「停止 windows-a11y-test」按鈕。"
            />
          </Step>
        </section>
      </Container>
    </main>
  )
}
