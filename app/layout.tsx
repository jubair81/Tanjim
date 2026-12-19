import './globals.css'
export const metadata = { title: 'Md Tanjim Al Jubair | Network Engineer', description: 'Personal portfolio' }
export default function L({ children }: any) {
  return (<html lang="en" suppressHydrationWarning><head>
    <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.theme;if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}` }} />
    <meta name="viewport" content="width=device-width,initial-scale=1" /></head><body>{children}</body></html>)
}
