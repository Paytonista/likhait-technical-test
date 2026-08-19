import React, { useEffect, useState } from "react";
import {  createCategory, fetchCategories } from "../services/api";
import { Category, CategoryFormData } from "../types";

import {  CategoryForm, CategoryTable } from "../components";
import { Modal, Button } from "../vibes";
import { COLORS } from "../constants/colors";

const CategoryPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  const pageStyle: React.CSSProperties = {
    padding: "48px 64px",
    minHeight: "100vh",
    background: COLORS.secondary.s01,
  };

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "24px",
    justifyContent: "space-between",
  };

  const leftHeaderStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "40px",
    fontWeight: 700,
    color: COLORS.secondary.s10,
    margin: 0,
    flexShrink: 0,
  };

  const loadingStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "48px",
    fontSize: "18px",
    color: COLORS.secondary.s08,
  };

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (data: CategoryFormData) => {
    try {
      await createCategory(data);
      setIsCategoryModalOpen(false);
      loadCategories();
    } catch (error) {
      console.error("Error creating category:", error);
      throw error;
    }
  };

  useEffect(() => {
    let isMounted = true;

      loadCategories();
    
      return () => {
          isMounted = false;
      };
    }, []);

  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <div style={leftHeaderStyle}>
          <h1 style={titleStyle}>Category Management</h1>
        </div>
        <div style={leftHeaderStyle}>
          <Button variant="primary" onClick={() => setIsCategoryModalOpen(true)}>
          Add Category
          </Button>
        </div>
        
      </div>

      <div>
        {loading ? (
          <div style={loadingStyle}>Loading...</div>
        ) : (
          <>
            <div style={{ marginTop: "32px" }}>
              <CategoryTable
                categories={categories}
                onCategoryUpdated={loadCategories}  
              />
            </div>
          </>
        )}
      </div>

      <Modal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        title="Add New Category"
      >
        <CategoryForm
          onSubmit={handleAddCategory}
          onCancel={() => setIsCategoryModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default CategoryPage;
