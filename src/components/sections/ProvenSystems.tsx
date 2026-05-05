
type ButtonProps = { className?: string };
function Button({ className }: ButtonProps) {
  return (
    <div className={className || "bg-gradient-to-r flex flex-col from-[#c635ff] items-center px-[32px] py-[20px] relative rounded-[100px] to-[#0095df]"}>
      <div className="flex flex-col font-sans font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] sm:text-[16px] text-center text-white">
        <p className="leading-[1.6]">Book a System Consultation</p>
      </div>
    </div>
  );
}

export function ProvenSystems() {
  return (
    <>
        <div className="content-stretch flex flex-col items-center pt-16 lg:pt-[100px] px-6 md:px-12 lg:px-[80px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-10 lg:gap-[48px] items-center max-w-[1536px] relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-4 lg:gap-[24px] items-center relative shrink-0 w-full">
              <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                <div className="flex flex-col font-display font-extrabold justify-center leading-[0] relative shrink-0 text-[28px] sm:text-[32px] lg:text-[36px] text-center text-white w-full">
                  <p className="leading-[1.2]">{`Proven Systems in High-Stakes Industries `}</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                <div className="flex flex-col font-sans font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] lg:text-[16px] text-[color:#a0a7b8] text-center w-full">
                  <p className="leading-[1.6]">{`WellsGroup operates a growing portfolio of digital platforms that handle real data and real transactions every day. `}</p>
                </div>
              </div>
            </div>
            <div className="content-stretch grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-[48px] items-stretch justify-center relative shrink-0 w-full">
              <div className="bg-[#333] border border-[rgba(0,0,0,0)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[12px] items-start min-w-0 px-5 py-6 lg:px-[25px] lg:py-[33px] relative rounded-[24px] lg:rounded-[32px] self-stretch w-full">
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                    <div className="h-[48px] relative shrink-0 w-[53.063px]">
                      <p className="absolute font-sans font-bold leading-[48px] left-0 not-italic text-[32px] lg:text-[48px] text-[color:#a0a7b8] top-0 whitespace-nowrap">
                        01
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <p className="flex-[1_0_0] font-display font-extrabold leading-[24px] lg:leading-[28px] line-clamp-2 min-w-px relative text-[18px] lg:text-[20px] text-white">{`Logistics & Transportation`}</p>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <p className="flex-[1_0_0] font-sans font-normal leading-[1.6] min-w-px not-italic relative text-[14px] text-[color:#a0a7b8]">{`Real-time dispatching and fleet management systems. `}</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#333] border border-[rgba(0,0,0,0)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[12px] items-start min-w-0 px-5 py-6 lg:px-[25px] lg:py-[33px] relative rounded-[24px] lg:rounded-[32px] self-stretch w-full">
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                    <div className="h-[48px] relative shrink-0 w-[53.063px]">
                      <p className="absolute font-sans font-bold leading-[48px] left-0 not-italic text-[32px] lg:text-[48px] text-[color:#a0a7b8] top-0 whitespace-nowrap">
                        02
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <p className="flex-[1_0_0] font-display font-extrabold leading-[24px] lg:leading-[28px] line-clamp-2 min-w-px relative text-[18px] lg:text-[20px] text-white">{`SaaS & Subscription Products`}</p>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <p className="flex-[1_0_0] font-sans font-normal leading-[1.6] min-w-px not-italic relative text-[14px] text-[color:#a0a7b8]">{`Multi-tenant architectures and secure API layers. `}</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#333] border border-[rgba(0,0,0,0)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[12px] items-start min-w-0 px-5 py-6 lg:px-[25px] lg:py-[33px] relative rounded-[24px] lg:rounded-[32px] self-stretch w-full">
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                    <div className="h-[48px] relative shrink-0 w-[65px]">
                      <p className="absolute font-sans font-bold leading-[48px] left-0 not-italic text-[32px] lg:text-[48px] text-[color:#a0a7b8] top-0 whitespace-nowrap">
                        03
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <p className="flex-[1_0_0] font-display font-extrabold leading-[24px] lg:leading-[28px] line-clamp-2 min-w-px relative text-[18px] lg:text-[20px] text-white">{`Media & Content Ecosystems`}</p>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <p className="flex-[1_0_0] font-sans font-normal leading-[1.6] min-w-px not-italic relative text-[14px] text-[color:#a0a7b8]">{`High-volume distribution platforms optimized for AI-driven search. `}</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#333] border border-[rgba(0,0,0,0)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[12px] items-start min-w-0 px-5 py-6 lg:px-[25px] lg:py-[33px] relative rounded-[24px] lg:rounded-[32px] self-stretch w-full">
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                    <div className="h-[48px] relative shrink-0 w-[65px]">
                      <p className="absolute font-sans font-bold leading-[48px] left-0 not-italic text-[32px] lg:text-[48px] text-[color:#a0a7b8] top-0 whitespace-nowrap">
                        04
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <p className="flex-[1_0_0] font-display font-extrabold leading-[24px] lg:leading-[28px] line-clamp-2 min-w-px relative text-[18px] lg:text-[20px] text-white">{`Education & Marketplace`}</p>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <p className="flex-[1_0_0] font-sans font-normal leading-[1.6] min-w-px not-italic relative text-[14px] text-[color:#a0a7b8]">{`Secure portals and multi-channel support infrastructures. `}</p>
                  </div>
                </div>
              </div>
            </div>
            <Button className="bg-gradient-to-r content-stretch flex flex-col justify-center from-[#c635ff] items-center px-[24px] py-[16px] sm:px-[32px] sm:py-[20px] relative rounded-[100px] shrink-0 to-[#0095df] w-full sm:w-auto" />
          </div>
        </div>
    </>
  );
}
