// import { createFeatureSelector, createSelector } from '@ngrx/store';
// import { ProductState } from '../reducers/product';

// export const selectProductState = createFeatureSelector<ProductState>('focus');

// export const selectItems = createSelector(selectProductState, (state) => state.items);
// export const selectLoading = createSelector(selectProductState, (state) => state.loading);
// export const selectError = createSelector(selectProductState, (state) => state.error);
// export const selectCurrentPage = createSelector(selectProductState, (state) => state.currentPage);
// export const selectTotalCount = createSelector(selectProductState, (state) => state.totalCount);
// export const selectItemsPerPage = createSelector(selectProductState, (state) => state.itemsPerPage);
// export const selectSearchQuery = createSelector(selectProductState, (state) => state.searchQuery);

// export const selectFilteredItems = createSelector(
//   selectItems,
//   selectSearchQuery,
//   (items, searchQuery) =>
//     items.filter((item) => item.title.toLowerCase().includes(searchQuery.toLowerCase())),
// );

// export const selectIsMore = createSelector(
//   selectTotalCount,
//   selectItems,
//   (totalCount, items) => items.length >= totalCount,
// );
