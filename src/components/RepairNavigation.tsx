import {useRef, useState} from "react";
import {Link, type LinkOptions} from "@tanstack/react-router";
import {ArrowRight, House, PaintRoller, Wrench, X, type LucideIcon} from "lucide-react";
import {WhatsAppLink} from "@/components/ContactActions";
import {repairScopeAnchors} from "@/config/content";
import {m} from "@/paraglide/messages.js";

export function RepairNavigation() {
  return (
    <nav className="repair-nav" aria-label={m.home_repair_nav_label()}>
      <h2>{m.home_job_heading()}</h2>
      <ul className="repair-types">
        <RepairChoice
          icon={PaintRoller}
          title={m.home_repair_cosmetic()}
          hint={m.home_cosmetic_hint()}
          destination={{to: "/services", hash: repairScopeAnchors.cosmetic}}
        />
        <RepairChoice
          icon={House}
          title={m.home_repair_capital()}
          hint={m.home_capital_hint()}
          destination={{to: "/services", hash: repairScopeAnchors.capital}}
        />
        <RepairChoice
          icon={Wrench}
          title={m.home_repair_handyman()}
          hint={m.home_handyman_hint()}
          destination={{to: "/services/$category", params: {category: "handyman"}}}
        />
      </ul>
    </nav>
  );
}

type ChoiceProps = {
  icon: LucideIcon;
  title: string;
  hint: string;
  destination: LinkOptions;
};

function RepairChoice({icon: Icon, title, hint, destination}: ChoiceProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<string>(() => m.service_whatsapp_template({shortTitle: title}));
  return (
    <li>
      <Link
        {...destination}
        className="repair-choice"
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          // WebKit does not always focus a link on pointer activation.
          event.currentTarget.focus({preventScroll: true});
          dialog.current.showModal();
        }}
      >
        <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
        <span>
          <strong>{title}</strong>
          <small>{hint}</small>
        </span>
        <ArrowRight size={21} aria-hidden="true" />
      </Link>
      <dialog ref={dialog} className="inquiry-dialog" aria-label={title} closedby="any">
        <form method="dialog">
          <h2>{title}</h2>
          <button type="submit" className="review-close" aria-label={m.close_dialog()}>
            <X size={22} aria-hidden="true" />
          </button>
        </form>
        <Link className="text-link" {...destination} onClick={() => dialog.current?.close()}>
          {m.service_detail_works()} <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <textarea rows={5} aria-label={m.contact_quote_title()} value={draft} onChange={(event) => setDraft(event.currentTarget.value)} />
        <p>{m.contact_quote_hint()}</p>
        <WhatsAppLink message={draft} />
      </dialog>
    </li>
  );
}
