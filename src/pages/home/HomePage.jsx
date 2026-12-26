import { ActiveListSection } from "./ActiveListSection";
import { PreviousListsSection } from "./PreviousListsSection";
import { LifetimeExpensesSection } from "./LifetimeExpensesSection";

export function HomePage(){
    return(
        <main>
        <h1>Welcome to My Listora</h1>
        <p>Keep your shopping organized and your expenses under control.</p>

            <ActiveListSection />
            <PreviousListsSection />
            <LifetimeExpensesSection />
        
        </main>
    );
}