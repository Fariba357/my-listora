import { ActiveListSection } from "./ActiveListSection";
import { PreviousListsSection } from "./PreviousListsSection";
import { LifetimeExpensesSection } from "./LifetimeExpensesSection";
import "./HomePage.css";

export function HomePage(){
    return(
        <main className="home-page">
        <h2>Keep your shopping organized and your expenses under control.</h2>

        <div className="home-cards">
            <ActiveListSection />
            <PreviousListsSection />
            <LifetimeExpensesSection />
        </div>
        
        </main>
    );
}