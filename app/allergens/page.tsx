export default function AllergenGuide() {
  return (
    <div className="max-w-5xl mx-auto p-8 md:p-12 text-gray-300 leading-relaxed">
      <h1 className="text-4xl md:text-5xl mb-2 font-bold text-white tracking-tight">Allergen Information</h1>
      <p className="mb-10 text-gray-400 border-b border-gray-800 pb-6">Effective Date: March 30, 2026</p>

      <div className="space-y-8">
        
        {/* CRITICAL DISCLAIMER */}
        <section className="bg-red-950/30 border border-red-900/50 p-6 rounded-xl mb-8">
          <h2 className="text-2xl font-bold text-red-400 mb-3">Important Disclaimer</h2>
          <p className="text-red-200">
            At Troy Hibachi Ramen, the health and safety of our guests is our top priority. However, please be aware that our food may contain or come into contact with common allergens, such as dairy, eggs, wheat, soybeans, tree nuts, peanuts, fish, shellfish, and sesame. 
            <br /><br />
            <strong>Cross-Contamination Warning:</strong> Because we prepare our food in a shared kitchen and cook on shared hibachi grills, we cannot guarantee that any menu item is completely free of allergens. If you have a severe allergy, please inform your server before ordering, and we will do our best to accommodate you, though we cannot ensure a 100% allergen-free environment.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">1. Seafood (Fish & Crustacean Shellfish)</h2>
          <p className="mb-4">Seafood is a core part of our menu. Please be aware of the following:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-gray-100">Hibachi:</strong> Shrimp, scallops, and other seafood are cooked on the same flat-top grills as chicken, steak, and vegetables.</li>
            <li><strong className="text-gray-100">Ramen Broths:</strong> Many traditional ramen broths and flavorings (tare) use <strong>dashi</strong>, which is made from bonito flakes (fish).</li>
            <li><strong className="text-gray-100">Toppings & Sauces:</strong> Fish cakes (narutomaki), oyster sauce, and certain sushi/appetizer items contain fish or shellfish extracts.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">2. Soy & Wheat (Gluten)</h2>
          <p className="mb-4">Soy and wheat are present in almost all areas of our kitchen:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-gray-100">Soy Sauce:</strong> Traditional soy sauce contains both soybeans and wheat. It is used extensively in our marinades, fried rice, and ramen broths.</li>
            <li><strong className="text-gray-100">Noodles:</strong> Our standard ramen noodles are made from wheat.</li>
            <li><strong className="text-gray-100">Cross-Contact:</strong> Items cooked in our fryers or on the hibachi grill will likely come into contact with soy and wheat products.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">3. Eggs & Dairy</h2>
          <p className="mb-4">While dairy is less common in traditional Japanese cuisine, we do utilize both dairy and eggs:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-gray-100">Eggs:</strong> Used heavily in our hibachi fried rice and served as a soft-boiled topping (ajitsuke tamago) in our ramen. Some of our noodles may also contain egg.</li>
            <li><strong className="text-gray-100">Dairy:</strong> We use garlic butter on our hibachi grills for cooking meats, seafood, and vegetables. Our famous "Yum Yum" sauce may also contain dairy and egg ingredients (mayonnaise base).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">4. Sesame</h2>
          <p className="mb-4">Sesame is a heavily used ingredient in our kitchen:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-gray-100">Oils & Garnishes:</strong> Toasted sesame oil is used in our ramen, marinades, and stir-fries. Sesame seeds are frequently used as a garnish on bowls, salads, and appetizers.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">5. Peanuts & Tree Nuts</h2>
          <p className="mb-4">
            While peanuts and tree nuts are not primary ingredients in our standard hibachi or ramen dishes, they may be present in specific seasonal desserts, salads, or special sauces. Furthermore, some ingredients we source from third-party facilities may be processed on equipment that handles nuts.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white mb-4">6. The Hibachi Experience & Shared Surfaces</h2>
          <p className="mb-4">
            Our hibachi dining experience is centered around large, communal flat-top grills (teppanyaki). Because our chefs cook multiple guests' meals on the same surface simultaneously, <strong>cross-contact of allergens on the grill is highly likely</strong>. 
          </p>
          <p>
            If you have a severe allergy, we highly recommend speaking to a manager to discuss having your meal prepared in the back kitchen using separate, sanitized pans rather than on the communal dining room grills.
          </p>
        </section>

        <section className="mt-12">
          <div className="bg-gray-950 border border-gray-800 p-8 rounded-xl shadow-lg text-center">
            <h3 className="text-xl font-bold text-white mb-2">Have Questions About Our Ingredients?</h3>
            <p className="text-gray-400 mb-4">Please don't hesitate to reach out or ask to speak with a manager when you visit.</p>
            <div className="space-y-1 text-gray-300">
              <p>Troy Hibachi Ramen</p>
              <p>901 S Three Notch St, Troy, AL 36079</p>
              <p className="font-semibold mt-2">+1 (334) 672 6611</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}