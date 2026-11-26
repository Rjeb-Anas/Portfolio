
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const EMAIL = "anassrjeb929@example.com";

const contacts = [
  {
    icon: Mail,
    title: "Email",
    value: EMAIL,
    description: "Contact professionnel",
    href: `mailto:${EMAIL}`,
    action: "Envoyer un email",
  },
  {
    icon: MapPin,
    title: "Localisation",
    value: "Fès, Maroc",
    description: "Faculté des Sciences et Techniques de Fès",
    href: null,
    action: null,
  },
];

const socials = [
  {
    icon: FaGithub,
    name: "GitHub",
    description: "Mes projets et dépôts de code",
    href: "https://github.com/Rjeb-Anas",
  },
  {
    icon: FaLinkedin,
    name: "LinkedIn",
    description: "Mon profil professionnel",
    href: "https://www.linkedin.com/in/anass-rjeb-3346523b6/",
  },
];

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden bg-slate-50"
    >
      <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-cyan-100/50 blur-3xl" />
      <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="site-container relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-100 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700">
            <MessageCircle size={16} />
            Contact
          </span>

          <h2 className="mb-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Entrons en <span className="text-cyan-600">contact</span>
          </h2>

          <p className="text-base leading-8 text-slate-600">
            Pour toute opportunité professionnelle, collaboration ou
            échange autour de la cybersécurité et du développement web.
          </p>
        </motion.div>

        {/* Contact information */}
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.div
                key={contact.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                  <Icon size={25} />
                </div>

                <p className="mb-2 text-sm font-semibold text-slate-500">
                  {contact.title}
                </p>

                <h3 className="mb-2 break-words text-xl font-bold text-slate-900">
                  {contact.value}
                </h3>

                <p className="mb-6 text-sm text-slate-500">
                  {contact.description}
                </p>

                {contact.href && (
                  <a
                    href={contact.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-cyan-700 transition hover:text-cyan-800"
                  >
                    {contact.action}
                    <ArrowUpRight size={17} />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Social networks */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-10 max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          <div className="mb-7 text-center">
            <h3 className="text-xl font-bold text-slate-900">
              Retrouvez-moi sur les réseaux
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Découvrez mon parcours et mes réalisations.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {socials.map((social, index) => {
              const Icon = social.icon;

              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-50/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition group-hover:bg-cyan-100 group-hover:text-cyan-700">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900">
                        {social.name}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        {social.description}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-slate-400 transition group-hover:text-cyan-600"
                  />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        {/* Copy email */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-700"
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? "Adresse copiée" : "Copier mon adresse email"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
