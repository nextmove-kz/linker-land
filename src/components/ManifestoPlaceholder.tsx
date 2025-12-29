import Contact from "./Contact";
import { FileText, MessageCircle } from "lucide-react";

// Russian translations for contact modal
const contactTranslations = {
  title: "Давайте работать вместе",
  description: "Скажите нам, как с вами связаться, и мы начнем разговор.",
  contactMethodLabel: "Как нам с вами связаться?",
  contactInfoLabel: "Ваша контактная информация",
  methods: {
    email: "Email",
    telegram: "Telegram",
    whatsapp: "WhatsApp",
    other: "Другое"
  },
  placeholders: {
    email: "ваш@email.com",
    telegram: "@вашusername",
    whatsapp: "+1234567890",
    other: "Как мы можем с вами связаться?"
  },
  submit: "Связаться →",
  submitting: "Отправка...",
  toasts: {
    infoRequired: {
      title: "Требуется контактная информация",
      description: "Пожалуйста, предоставьте вашу контактную информацию"
    },
    success: {
      title: "Сообщение получено!",
      description: "Мы свяжемся с вами в ближайшее время."
    },
    error: {
      title: "Ошибка",
      description: "Не удалось отправить сообщение. Попробуйте ещё раз."
    }
  },
  validation: {
    invalidEmail: "Пожалуйста, введите корректный email адрес",
    invalidTelegram: "Пожалуйста, введите корректный Telegram username (минимум 5 символов)",
    invalidWhatsapp: "Пожалуйста, введите корректный номер телефона с кодом страны"
  }
};

interface ManifestoPlaceholderProps {
  logoUrl: string;
  aboutUsUrl?: string;
}

const ManifestoPlaceholder = ({ logoUrl, aboutUsUrl = "#" }: ManifestoPlaceholderProps) => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Branding - top left */}
      <header className="absolute top-6 left-6 md:top-8 md:left-8 flex items-center gap-2 z-10">
        <img src={logoUrl} alt="Linker" className="h-8 w-8" />
        <span className="text-xl font-bold text-[#7B39ED]">Linker</span>
      </header>

      {/* Subtle "building" indicator - bottom right */}
      <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 flex items-center gap-2 text-muted-foreground text-sm">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
        <span className="font-mono text-xs tracking-wide">В разработке...</span>
      </div>

      {/* Main content - centered */}
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="flex flex-col gap-3 w-full max-w-sm">
          {/* About Us Button */}
          <a
            href={aboutUsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 h-14 px-5 text-base font-medium border border-border rounded-md bg-background transition-all duration-200 hover:bg-primary hover:border-primary hover:text-primary-foreground"
          >
            <FileText className="h-5 w-5 text-primary transition-colors duration-200 group-hover:text-primary-foreground" />
            <span>О нас</span>
          </a>

          {/* Contact Button */}
          <Contact
            translations={contactTranslations}
            trigger={
              <button
                className="group flex items-center gap-3 h-14 px-5 text-base font-medium border border-border rounded-md bg-background transition-all duration-200 hover:bg-primary hover:border-primary hover:text-primary-foreground w-full"
              >
                <MessageCircle className="h-5 w-5 text-primary transition-colors duration-200 group-hover:text-primary-foreground" />
                <span>Связаться</span>
              </button>
            }
          />
        </div>
      </main>
    </div>
  );
};

export default ManifestoPlaceholder;
