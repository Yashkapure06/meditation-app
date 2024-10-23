import { StyleSheet } from "react-native";

import { COLORS, FONT, SIZES } from "../../../constants";

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginTop: SIZES.large,
  },

  searchContainer: {
    marginTop: SIZES.large,
    height: 50,
    width: "100%",
  },
  searchWrapper: {
    flexDirection: "column",
    marginTop: SIZES.large,
    backgroundColor: COLORS.white,
    marginRight: SIZES.small,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: SIZES.medium,
    height: "100%",
  },
  searchInput: {
    fontFamily: FONT.regular,
    width: "100%",
    height: "100%",
    paddingHorizontal: SIZES.medium,
  },
  searchBtn: {
    backgroundColor: COLORS.primary,
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: SIZES.medium,
    marginTop: SIZES.large,
  },
  searchBtnText: {
    color: COLORS.white,
    fontFamily: FONT.bold,
    fontSize: SIZES.h3,
  },
});

export default styles;
