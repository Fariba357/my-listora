import { ActiveListSection } from "./ActiveListSection";
import { PreviousListsSection } from "./PreviousListsSection";
import { LifetimeExpensesSection } from "./LifetimeExpensesSection";
import "./HomePage.css";

export function HomePage(){
    return(
        <main className="home-page">
        <h1>Welcome to My Listora</h1>
        <p>Keep your shopping organized and your expenses under control.</p>

        <div className="home-cards">
            <ActiveListSection />
            <PreviousListsSection />
            <LifetimeExpensesSection />
        </div>
        
        </main>
    );
}