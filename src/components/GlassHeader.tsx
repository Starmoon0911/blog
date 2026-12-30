import LiquidGlass from 'liquid-glass-react';

export default function GlassHeader() {
  return (
    <LiquidGlass
      className="
        z-2
        motion-reduce:transition-none! motion-reduce:[&_*]:transition-none!
        [&_.glass]:w-full [&_.glass>div]:w-full
        [&_.glass]:shadow-[inset_2.574px_2.399px_11.08px_0px_#ffffff24,inset_1.645px_1.533px_5.54px_0px_#ffffff24,-11.15px_-10.392px_48px_-12px_#00000026,-1.858px_-1.732px_12px_-8px_#00000026]!

        [&_.glass]:border
      [&_.glass]:border-white/20
        "
      displacementScale={100}
      blurAmount={0.4}
      saturation={140}
      aberrationIntensity={2}
      elasticity={0}
      cornerRadius={50}
      padding="0"
      style={{ position: 'absolute', top: '50%', left: '50%', width: '100%' }}
    >
      <div className="relative grid min-h-[84px] grid-cols-[1fr_auto] items-center gap-y-0 px-6 py-1 md:min-h-16 md:grid-cols-[1fr_auto_1fr] md:px-8 md:py-0 2xl:min-h-[90px] 2xl:ps-[38px] 2xl:pe-[49px]">
        <a className="justify-self-start pb-[0.18em] font-imperial text-4xl leading-none tracking-[0.08em] lg:text-[2.5rem] 2xl:text-5xl" href="#" aria-label="Wesley 首頁">wesley</a>
        <nav className="col-span-full row-start-2 flex items-center justify-center gap-4 font-jetbrains text-sm leading-[1.3] font-medium tracking-[2px] [&>span]:font-thin [&>span]:italic [&>span]:text-[#aaa] [&>span]:opacity-65 [&_a]:py-1 [&_a:hover]:text-[#b7eaff] md:col-span-1 md:row-auto md:gap-4 md:text-base lg:text-lg 2xl:gap-5 2xl:text-xl 2xl:tracking-[3px]" aria-label="主要導覽">
          <a href="#" aria-current="page">home</a>
          <span aria-hidden="true">/</span>
          <a href="#">blog</a>
          <span aria-hidden="true">/</span>
          <a href="#">about</a>
        </nav>
        <div className="col-start-2 row-start-1 flex justify-self-end gap-3.5 [&_a]:grid [&_a]:min-h-11 [&_a]:min-w-[30px] [&_a]:place-items-center [&_a:hover]:text-[#b7eaff] [&_img]:h-auto [&_img]:w-[21px] md:col-auto md:row-auto lg:gap-5 2xl:gap-6 2xl:[&_img]:w-6">
          <a href="#" aria-label="Instagram"><img src="/images/instagram.png" alt="" width="30" height="30" /></a>
          <a href="#" aria-label="GitHub"><img src="/images/github.png" alt="" width="30" height="30" /></a>
        </div>
      </div>
    </LiquidGlass>
  );
}
