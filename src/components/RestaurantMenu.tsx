import type { Locale } from "@/content/copy";
import styles from "./RestaurantMenu.module.css";

const copy = {
  en: {
    category: "Restaurant menus", title: "When to serve a dish. What it costs to make.",
    intro: "Set canjeero aside for breakfast, or serve it all day. Switch meal times below to see what a guest can order.",
    example: "Example menu", period: "Meal time", breakfast: "Breakfast", lunch: "Lunch",
    dish: "Canjeero with honey", hours: "Breakfast only", available: "Available to order",
    unavailable: "Not served now", till: "The cashier can still sell the dish at the till outside breakfast hours.",
    costing: "Inside the kitchen", costTitle: "The cost of one serving",
    costBody: "Compare the ingredient cost with the selling price for each dish. The food cost report also tracks waste and staff meals.",
    price: "Selling price", ingredients: "Ingredients", share: "of the price goes to ingredients",
  },
  so: {
    category: "Liiska cuntada makhaayadda", title: "Goorta saxanka la dalban karo iyo kharashka ku baxa.",
    intro: "Canjeerada u qoondee quraacda ama maalinta oo dhan bixi. Hoos ka dooro waqti cunto si aad u aragto waxa martidu dalban karto.",
    example: "Tusaale liis cunto", period: "Waqtiga cuntada", breakfast: "Quraac", lunch: "Qado",
    dish: "Canjeero iyo malab", hours: "Quraacda oo keliya", available: "Waa la dalban karaa",
    unavailable: "Hadda lama dalban karo", till: "Xitaa marka waqtiga quraacdu dhammaado, khasnajigu weli wuu iibin karaa saxankan.",
    costing: "Gudaha jikada", costTitle: "Kharashka hal saxan",
    costBody: "Isbarbar dhig qiimaha saxanka iyo kharashka maaddooyinkiisa. Warbixinta kharashka cuntadu waxay kaloo muujisaa cuntada khasaartey iyo cuntada shaqaalaha.",
    price: "Qiimaha iibka", ingredients: "Maaddooyinka", share: "qiimaha iibka ah ayaa ku baxa maaddooyinka",
  },
};

export function RestaurantMenu({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section id="restaurant-menu" className="section" aria-labelledby="menu-heading">
      <div className="container">
        <p className="eyebrow">{t.category}</p>
        <h2 className="h2" id="menu-heading">{t.title}</h2>
        <p className={styles.intro}>{t.intro}</p>
        <div className={styles.spread}>
          <article className={styles.menu}>
            <header className={styles.toolbar}>
              <h3>{t.example}</h3>
              <fieldset className={styles.switch}>
                <legend className="sr-only">{t.period}</legend>
                {[t.breakfast, t.lunch].map((label, i) => (
                  <label key={label}><input className="sr-only" type="radio" name="restaurant-period" value={i} defaultChecked={i === 0} /><span>{label}</span></label>
                ))}
              </fieldset>
            </header>
            <div className={styles.dish}>
              <p>{t.hours}</p><h4>{t.dish}</h4>
              <div aria-live="polite">
                <strong className={styles.available}>{t.available}</strong>
                <strong className={styles.closed}>{t.unavailable}</strong>
              </div>
            </div>
            <p className={styles.note}>{t.till}</p>
          </article>
          <article className={styles.cost}>
            <p>{t.costing}</p><h3 className="h3">{t.costTitle}</h3>
            <dl><div><dt>{t.price}</dt><dd>$2.00</dd></div><div><dt>{t.ingredients}</dt><dd>$0.60</dd></div></dl>
            <div className={styles.meter} aria-hidden="true" />
            <p className={styles.share}><strong>30%</strong> {t.share}</p>
            <p className={styles.note}>{t.costBody}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
