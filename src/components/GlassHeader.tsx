import LiquidGlass from 'liquid-glass-react';

export default function GlassHeader() {
  return (
    <LiquidGlass
      className="
      motion-reduce:transition-none! motion-reduce:[&_*]:transition-none! [&_.glass]:w-full [&_.glass]:border
      [&_.glass]:border-white/24 [&_.glass]:bg-white/4
      [&_.glass]:shadow-[inset_2.574px_2.399px_11.08px_rgb(255_255_255/14%),inset_1.645px_1.533px_5.54px_rgb(255_255_255/14%),-11px_-10px_48px_-12px_rgb(0_0_0/35%)]!
      [&_.glass>div]:w-full
    "
      displacementScale={64}
      blurAmount={0.16}
      saturation={130}
      aberrationIntensity={2}
      elasticity={0}
      cornerRadius={50}
      padding="0"
      // LiquidGlass reads these values to position its companion effect layers.
      style={{ position: 'absolute', top: '50%', left: '50%', width: '100%' }}
    >
      <div className="
      grid grid-cols-[1fr_auto_1fr] items-center min-h-[clamp(54px,calc(90*var(--u)),100px)]
      ps-[calc(38*var(--u))] pe-[calc(49*var(--u))] home-mobile:min-h-[100px] home-mobile:grid-cols-[1fr_auto]
      home-mobile:gap-y-1 home-mobile:py-2.5 home-mobile:px-[22px]
    ">
        <a className="
      justify-self-start font-imperial text-[clamp(2rem,calc(60*var(--u)),4rem)] leading-none
      tracking-[calc(5*var(--u))] pb-[0.18em] home-mobile:text-[2.5rem]
    " href="#" aria-label="Wesley 首頁">wesley</a>
        <nav className="
      flex items-center gap-[calc(20*var(--u))] font-jetbrains text-[clamp(0.875rem,calc(30*var(--u)),2rem)]
      leading-[1.3] font-medium tracking-[calc(5*var(--u))] [&>span]:font-thin [&>span]:italic
      [&>span]:text-[#aaa] [&>span]:opacity-65 [&_a:hover]:text-[#b7eaff] home-mobile:row-start-2
      home-mobile:col-span-full home-mobile:justify-center home-mobile:gap-4 home-mobile:text-sm
      home-mobile:leading-[1.3] home-mobile:tracking-[2px] home-mobile:[&_a]:py-2
    " aria-label="主要導覽">
          <a href="#" aria-current="page">home</a>
          <span aria-hidden="true">/</span>
          <a href="#">blog</a>
          <span aria-hidden="true">/</span>
          <a href="#">about</a>
        </nav>
        <div className="
      flex justify-self-end gap-[calc(30*var(--u))] [&_a]:grid [&_a]:place-items-center [&_a]:min-h-11
      [&_a]:min-w-[30px] [&_a:hover]:text-[#b7eaff] [&_img]:w-[clamp(18px,calc(30*var(--u)),32px)]
      [&_img]:h-auto home-mobile:col-start-2 home-mobile:row-start-1 home-mobile:gap-3.5
      home-mobile:[&_img]:w-[21px]
    ">
          <a href="#" aria-label="Instagram"><img src="/images/instagram.png" alt="" width="30" height="30" /></a>
          <a href="#" aria-label="GitHub"><img src="/images/github.png" alt="" width="30" height="30" /></a>
        </div>
      </div>
    </LiquidGlass>
  );
}
