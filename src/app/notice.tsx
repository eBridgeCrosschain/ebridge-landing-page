import Image from 'next/image';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const notice = {
  title: 'eBridge services suspended',
  description: 'Due to a security incident and ongoing security risks, eBridge cross-chain services have been suspended.',
  instruction: 'Do not initiate any cross-chain transfers.',
  titleZh: 'eBridge 服务已暂停',
  descriptionZh: '因安全事件及持续安全风险，跨链服务已暂停。',
  instructionZh: '请勿继续发起跨链转账。',
};

export default function ServiceNotice() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <Image src={`${basePath}/brand/logo.png`} alt="eBridge" width={200} height={32} priority className="header-logo" />
        <span className="header-status"><span aria-hidden="true" /> Service suspended</span>
      </header>
      <main className="hero">
        <Image src={`${basePath}/brand/hero-background.png`} alt="" fill priority sizes="100vw" className="hero-art" />
        <section className="notice" aria-labelledby="notice-title">
          <h1 id="notice-title">{notice.title}</h1>
          <p className="description">{notice.description}</p>
          <div className="warning">
            <span className="warning-icon" aria-hidden="true">!</span>
            <strong>{notice.instruction}</strong>
          </div>
          <div className="translation" lang="zh-CN">
            <h2>{notice.titleZh}</h2>
            <p>{notice.descriptionZh}</p>
            <p className="translation-warning">{notice.instructionZh}</p>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <Image src={`${basePath}/brand/footer-logo.png`} alt="eBridge" width={142} height={32} />
        <span>eBridge · Service suspension notice</span>
      </footer>
    </div>
  );
}
