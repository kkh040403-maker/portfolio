import { ArtworkFrame } from '../components/ArtworkFrame';
import type { ContactData } from '../types/portfolio';

interface ContactPageProps {
  contact: ContactData;
}

export function ContactPage({ contact }: ContactPageProps) {
  const instagramHref = contact.instagramUrl.trim()
    ? contact.instagramUrl.trim()
    : contact.instagramHandle.trim()
    ? `https://instagram.com/${contact.instagramHandle.replace(/^@/, '').trim()}`
    : '';

  return (
    <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-16">
      <header className="max-w-3xl pb-12 border-b border-[#B5A38D]/35">
        <p className="font-sans-en text-[10px] tracking-[0.3em] uppercase text-[#817568]">
          Photography &amp; Creative Collaboration
        </p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl text-[#302B27] leading-[1.06] text-balance">
          Let&apos;s Create <br className="hidden sm:inline" />
          <span className="italic font-normal">Something Beautiful.</span>
        </h1>
      </header>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        <div className="lg:col-span-6 lg:pr-8 space-y-10">
          <p className="font-serif-kr text-[15px] text-[#302B27]/85 leading-[1.95]">
            화보 촬영, 브랜드 캠페인, 예술 협업 및 전시 관련 문의를 환영합니다. 아래 연락처를 통해 편히 말씀 남겨주세요.
          </p>

          <dl className="space-y-8 pt-6 border-t border-[#B5A38D]/35">
            <div>
              <dt className="font-sans-en text-[10px] tracking-[0.26em] uppercase text-[#817568]">
                Email
              </dt>
              <dd className="mt-2 font-serif-kr text-base text-[#302B27] break-all">
                {contact.email.trim() ? (
                  <a
                    href={`mailto:${contact.email.trim()}`}
                    className="hover:text-[#817568] border-b border-transparent hover:border-[#B5A38D] transition-colors pb-0.5"
                  >
                    {contact.email.trim()}
                  </a>
                ) : (
                  <span className="text-[#817568] text-sm">
                    이메일 미등록 (관리자 페이지에서 설정 가능)
                  </span>
                )}
              </dd>
            </div>

            <div>
              <dt className="font-sans-en text-[10px] tracking-[0.26em] uppercase text-[#817568]">
                Instagram
              </dt>
              <dd className="mt-2 font-serif-kr text-base text-[#302B27]">
                {instagramHref ? (
                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#817568] border-b border-transparent hover:border-[#B5A38D] transition-colors pb-0.5"
                  >
                    {contact.instagramHandle.trim() || instagramHref}
                  </a>
                ) : (
                  <span className="text-[#817568] text-sm">
                    인스타그램 미등록 (관리자 페이지에서 설정 가능)
                  </span>
                )}
              </dd>
            </div>

            <div>
              <dt className="font-sans-en text-[10px] tracking-[0.26em] uppercase text-[#817568]">
                Contact
              </dt>
              <dd className="mt-2 font-serif-kr text-base text-[#302B27]">
                {contact.phone.trim() ? (
                  <span>{contact.phone.trim()}</span>
                ) : (
                  <span className="text-[#817568] text-sm">
                    연락처 미등록 (관리자 페이지에서 설정 가능)
                  </span>
                )}
              </dd>
            </div>

            {contact.location.trim() && (
              <div>
                <dt className="font-sans-en text-[10px] tracking-[0.26em] uppercase text-[#817568]">
                  Studio Base
                </dt>
                <dd className="mt-2 font-sans-en text-sm tracking-[0.06em] text-[#302B27]">
                  {contact.location.trim()}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="lg:col-span-6 lg:pl-4">
          <div className="w-full max-w-[560px] mx-auto lg:ml-auto">
            <ArtworkFrame
              photo={contact.contactPhoto ?? null}
              placeholderLabel="Contact Studio Archive"
              placeholderAspect="editorial"
              priority
              hoverZoom={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
