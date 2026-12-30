import { ActiveListSection } from "./ActiveListSection";
import { PreviousListsSection } from "./PreviousListsSection";
import { LifetimeExpensesSection } from "./LifetimeExpensesSection";
import "./HomePage.css";

export function HomePage({ t }){
    return(
        <main className="home-page">
        <h2>{t.homeDescription}</h2>

        <div className="home-cards">
           <ActiveListSection t={t} />
<PreviousListsSection t={t} />
<LifetimeExpensesSection t={t} />
        </div>
        
        </main>
    );
}