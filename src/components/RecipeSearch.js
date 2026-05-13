'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './RecipeSearch.module.css';

export default function RecipeSearch() {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [currentInput, setCurrentInput] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchWrapperRef = useRef(null);

  const popularIngredients = [
    'Telur', 'Daging', 'Tahu', 'Tempe', 'Sawi', 'Tomat', 'Kentang'
  ];

  const allIngredients = [
    'Telur', 'Daging Sapi', 'Daging Ayam', 'Tahu', 'Tempe', 'Sawi',
    'Tomat', 'Kentang', 'Bawang Merah', 'Bawang Putih', 'Cabai',
    'Wortel', 'Bayam', 'Kangkung', 'Brokoli', 'Jamur', 'Sosis', 'Udang'
  ];

  const dummyRecipes = [
    { id: 1, title: 'Tumis Tahu', description: 'Kombinasi sempurna antara tahu dan sayuran segar.', time: '10 menit', portions: '1 porsi', cals: '220 kal', ingredients: ['Tahu'] },
    { id: 2, title: 'Telur Dadar Sayur', description: 'Telur dadar tebal dengan campuran sayuran sehat.', time: '15 menit', portions: '2 porsi', cals: '300 kal', ingredients: ['Telur', 'Sawi'] },
    { id: 3, title: 'Orak Arik Tahu Telur', description: 'Menu sarapan praktis tinggi protein.', time: '10 menit', portions: '2 porsi', cals: '250 kal', ingredients: ['Telur', 'Tahu'] },
    { id: 4, title: 'Tumis Sawi Putih', description: 'Sayur bening sederhana yang menyegarkan.', time: '15 menit', portions: '3 porsi', cals: '100 kal', ingredients: ['Sawi'] },
    { id: 5, title: 'Sup Daging Tomat', description: 'Sup daging sapi hangat berkuah tomat asam segar.', time: '45 menit', portions: '4 porsi', cals: '450 kal', ingredients: ['Daging Sapi', 'Tomat'] },
    { id: 6, title: 'Perkedel Kentang', description: 'Perkedel kentang lembut dengan paduan telur.', time: '30 menit', portions: '4 porsi', cals: '180 kal', ingredients: ['Kentang', 'Telur'] },
  ];

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isIngredientSelected = (ingredient) => {
    return selectedIngredients.some(i => i.toLowerCase() === ingredient.toLowerCase());
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (selectedIngredients.length > 0) {
      setHasSearched(true);
      setShowSuggestions(false);
    }
  };

  const addIngredient = (ingredient) => {
    if (isIngredientSelected(ingredient)) return;
    setSelectedIngredients([...selectedIngredients, ingredient]);
    setCurrentInput('');
    setShowSuggestions(false);
  };

  const removeIngredient = (ingredient) => {
    setSelectedIngredients(selectedIngredients.filter(i => i !== ingredient));
  };

  const handleInputChange = (e) => {
    setCurrentInput(e.target.value);
    setShowSuggestions(true);
  };

  // Filter suggestions based on input
  const filteredSuggestions = allIngredients.filter(ing =>
    ing.toLowerCase().startsWith(currentInput.toLowerCase()) && !isIngredientSelected(ing)
  );

  // Filter recipes: show recipes that contain at least one of the selected ingredients.
  // Alternatively, you can change logic to require ALL selected ingredients.
  const filteredRecipes = dummyRecipes.filter(recipe => {
    if (selectedIngredients.length === 0) return false;
    // Check if recipe ingredients intersect with selected ingredients
    return selectedIngredients.some(selected =>
      recipe.ingredients.some(recipeIng => recipeIng.toLowerCase() === selected.toLowerCase())
    );
  });

  return (
    <section className={styles.recipeSearchSection}>
      <div className={`container ${styles.container}`}>

        {/* Header Section - Hides after search */}
        {!hasSearched && (
          <div className={styles.header}>
            <div className={styles.subheadingWrapper}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.chefIcon}>
                <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
                <line x1="6" x2="18" y1="17" y2="17" />
              </svg>
              <span className={styles.subheading}>Cari Resep dari Bahan</span>
            </div>
            <h1 className={styles.heading}>Punya bahan? Temukan Resepnya!</h1>
            <p className={styles.description}>
              Masukkan bahan yang kamu punya, kami akan rekomendasikan resep sehat yang bisa kamu buat
            </p>
          </div>
        )}

        {/* Search Interface */}
        <div className={styles.searchContainer} ref={searchWrapperRef}>
          <form onSubmit={handleSearch} className={styles.searchBar}>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.searchIcon}>
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>

            <div className={styles.inputWrapper}>
              {selectedIngredients.map(ingredient => (
                <div key={ingredient} className={styles.inputPill}>
                  {ingredient}
                  <button type="button" onClick={() => removeIngredient(ingredient)} className={styles.removePillBtn}>
                    ✕
                  </button>
                </div>
              ))}
              <input
                type="text"
                placeholder={selectedIngredients.length > 0 ? "Tambah bahan lain..." : "Ketik bahan disini..."}
                className={styles.searchInput}
                value={currentInput}
                onChange={handleInputChange}
                onFocus={() => setShowSuggestions(true)}
              />
            </div>

            <button type="submit" className={styles.searchButton}>Cari</button>
          </form>

          {/* Autocomplete Suggestions */}
          {showSuggestions && currentInput.length > 0 && (
            <div className={styles.suggestionsDropdown}>
              {filteredSuggestions.length > 0 ? (
                filteredSuggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className={styles.suggestionItem}
                    onClick={() => addIngredient(suggestion)}
                  >
                    <strong>{suggestion}</strong>
                  </div>
                ))
              ) : (
                <div className={styles.suggestionEmpty}>
                  Bahan tidak ditemukan
                </div>
              )}
            </div>
          )}

          {/* Popular Ingredients */}
          <div className={styles.popularSection}>
            <span className={styles.popularLabel}>Bahan populer:</span>
            <div className={styles.pillContainer}>
              {popularIngredients.map((ingredient) => {
                const isSelected = isIngredientSelected(ingredient);
                return (
                  <button
                    key={ingredient}
                    type="button"
                    className={`${styles.pillButton} ${isSelected ? styles.pillButtonSelected : ''}`}
                    onClick={() => addIngredient(ingredient)}
                    disabled={isSelected}
                  >
                    {!isSelected && '+ '}{ingredient}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Empty State vs Results State */}
        {!hasSearched ? (
          <div className={styles.emptyState}>
            <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.emptyIcon}>
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <h3 className={styles.emptyStateText}>Mulai Pencarian</h3>
          </div>
        ) : (
          <div className={styles.resultsContainer}>
            <div className={styles.resultsHeader}>
              <h2 className={styles.resultsHeading}>Hasil Pencarian</h2>
              <p className={styles.resultsSubtitle}>
                Ditemukan {filteredRecipes.length} resep yang cocok dengan bahan: {selectedIngredients.join(', ')}
              </p>
            </div>

            {filteredRecipes.length > 0 ? (
              <div className={styles.recipeGrid}>
                {filteredRecipes.map((recipe) => (
                  <div key={recipe.id} className={styles.recipeCard}>
                    <div className={styles.cardImagePlaceholder}></div>
                    <div className={styles.cardContent}>
                      <h3 className={styles.cardTitle}>{recipe.title}</h3>
                      <p className={styles.cardDesc}>{recipe.description}</p>
                      <div className={styles.cardMeta}>
                        <span className={styles.metaItem}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                          {recipe.time}
                        </span>
                        <span className={styles.metaItem}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                          {recipe.portions}
                        </span>
                        <span className={styles.metaItem}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>
                          {recipe.cals}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.noResultsBox}>
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.noResultsIcon}>
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <h3 className={styles.noResultsTitle}>Resep Tidak Ditemukan</h3>
                <p className={styles.noResultsText}>
                  Maaf, bahan yang kamu punya saat ini tidak cocok dengan resep yang ada, silahkan tambah beberapa bahan lagi.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
