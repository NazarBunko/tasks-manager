export interface QuickCategory {
    id: number;
    key: string;
}

export const QUICK_CATEGORIES_LIST = [
    { id: 1, key: "paint_my_apartment" },
    { id: 2, key: "clean_my_dirty_kitchen" },
    { id: 3, key: "mow_my_lawn" },
    { id: 4, key: "fix_my_sink" },
    { id: 5, key: "walk_my_dog" },
    { id: 6, key: "assemble_furniture" },
    { id: 7, key: "install_shelf" },
    { id: 8, key: "tutor_math" },
    { id: 9, key: "deliver_groceries" },
    { id: 10, key: "wash_my_car" },
] as const