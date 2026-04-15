import { colors } from "@/styles/colors";

import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 12,
    paddingBottom: 10
  },

  title: {
    color: colors.gray[300],
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    color: colors.green[700] ?? "#2E8B57",
    fontSize: 16,
    textAlign: "center",
  },
  header: {
    paddingHorizontal: 24,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    marginBottom: 32,
  },
  logo: {
    height: 32,
    width: 38
  },
  links: {
    borderTopWidth: 1,
    borderTopColor: colors.gray[600]
  },
  linksContent: {
    gap: 20,
    padding: 24,
    paddingBottom: 100
  },
  modal: {
    flex: 1,
    justifyContent: "flex-end"
  },
  modalContent: {
    backgroundColor: colors.gray[900],
    borderTopWidth: 1,
    borderTopColor: colors.gray[800],
    paddingBottom: 32,
    padding: 24
  },
  modalHeader : {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 32
  },
  modalCategory: {
    flex: 1,
    fontSize: 16,
    fontWeight: 500,
    color: colors.gray[400]
  },
  modalLinkName:{
    fontSize: 18,
    fontWeight: 600,
    color: colors.gray[200]
  },
  modalUrl: {
    fontSize: 14,
    color: colors.gray[400]
  },
  modalFooter: {
    flexDirection: "row",
    marginTop: 32,
    width: "100%",
    justifyContent: "space-between",
    borderTopWidth:1,
    borderTopColor: colors.gray[600],
    paddingVertical: 1,
    paddingBottom: 62,
    padding:10
  }
});
