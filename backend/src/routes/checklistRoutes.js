router.get(
    "/checklist",
    auth,
    controller.getChecklist
);