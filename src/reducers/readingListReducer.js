export default function readingListReducer(state, action) {
  switch (action.type) {
    case "SET_READING_LIST":
      return action.payload;

    case "ADD_TO_SHELF":
      return [...state, action.payload];

    case "REMOVE_FROM_SHELF":
      return state.filter((item) => item.id !== action.payload);

    case "UPDATE_PROGRESS":
      return state.map((item) =>
        item.id === action.payload.id
          ? {
              ...item,
              progress: action.payload.progress,
            }
          : item,
      );

    default:
      return state;
  }
}
