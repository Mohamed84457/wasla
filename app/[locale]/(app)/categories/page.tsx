import { Suspense } from "react";
// components
import CategoriesAppPage from "./components/categoriesAppPage";

export default function Categories(){
    return (
        <div>
            <Suspense fallback={null}>
                <CategoriesAppPage/>
            </Suspense>
        </div>
    )
}