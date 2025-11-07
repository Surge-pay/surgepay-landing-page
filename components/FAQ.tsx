"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqs = [
  {
    question: "How does Surgepay work",
    answer:
      "Link your bank and verify your ID. Add a recipient, enter the amount, confirm the rate, and send. Track the transfer to bank credit.",
  },
  {
    question: "How do I get started",
    answer:
      "Join our waitlist now. Just enter your email address above to join our waitlist, and we'll notify you as soon as we launch.",
  },
  {
    question: "How secure is my money",
    answer:
      "We never take custody. Licensed partners handle transmission. Every transfer is KYC and sanctions screened.",
  },
  {
    question: "Where is Surgepay available",
    answer: "US to India to start. More corridors are planned.",
  },
  {
    question: "How long do transfers take",
    answer:
      "Most transfers complete in seconds. Some may take longer due to bank checks.",
  },
  {
    question: "What if a transfer fails",
    answer:
      "Funds are returned to the source. Support is available on chat and email.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="mb-3 text-2xl font-medium text-gray-900 sm:mb-4 sm:text-3xl lg:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          <Accordion
            type="single"
            collapsible
            className="w-full space-y-4 sm:space-y-6 lg:space-y-8"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-none rounded-lg hover:bg-gray-50 data-[state=open]:bg-gray-50 transition-all duration-200"
              >
                <AccordionTrigger className="text-left px-4 py-3 sm:px-6 sm:py-4 text-xl sm:text-2xl md:text-2xl font-medium hover:no-underline [&[data-state=open]>svg]:rotate-180 cursor-pointer">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 px-4 pb-3 sm:px-6 sm:pb-4 text-sm sm:text-base leading-relaxed animate-in slide-in-from-top-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
