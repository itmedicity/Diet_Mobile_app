import { warningNofity } from "../Views/Constant/Constant";
import {
    MdReceiptLong,
    MdCheckCircle,
    MdDescription,
    MdAssignmentTurnedIn,
    MdPersonOff,
    MdPersonAddAlt
} from "react-icons/md";
import {
    ClipboardList,
    Activity,
    HeartPulse,
    UserRound,
    ChevronRight,
} from "lucide-react";


export const Data = {
    "ingredients": [
        "Basmati rice",
        "Chicken",
        "Yogurt",
        "Onions",
        "Tomatoes",
        "Ginger-garlic paste",
        "Green chilies",
        "Biriyani masala",
        "Turmeric powder",
        "Red chili powder",
        "Garam masala",
        "Fresh coriander leaves",
        "Mint leaves",
        "Ghee",
        "Cooking oil",
        "Salt",
        "Whole spices (bay leaf, cloves, cardamom, cinnamon)"
    ],
    "nutrition": [
        "Calories: 450–500 kcal per serving",
        "Protein: 25–30 g",
        "Carbohydrates: 50–55 g",
        "Fat: 18–22 g",
        "Fiber: 3–4 g"
    ]
}


export const inputStyle = {
    width: "100%",
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: 14,
    fontFamily: "var(--roboto-font)",
    // fontWeight: 500
};

export const DIET_ALT_COLORS = [
    { bg: '#d8d8d8', border: '#000000' }, // Black
    { bg: '#f5f2f2', border: '#8217d8' }  // Yellow
]


export const foodUnits = [
    { value: "g", label: "Gram (g)" },
    { value: "kg", label: "Kilogram (kg)" },
    { value: "mg", label: "Milligram (mg)" },

    { value: "ml", label: "Millilitre (ml)" },
    { value: "l", label: "Litre (l)" },

    { value: "pcs", label: "Pieces" },
    { value: "nos", label: "Numbers" },

    { value: "tsp", label: "Teaspoon" },
    { value: "tbsp", label: "Tablespoon" },
    { value: "cup", label: "Cup" },

    { value: "slice", label: "Slice" },
    { value: "plate", label: "Plate" },
    { value: "bowl", label: "Bowl" },

    { value: "pack", label: "Packet" },
    { value: "box", label: "Box" },

    { value: "serving", label: "Serving" }
];

export const DAYS = [
    "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday", "Sunday"
]



export const headerCell = {
    flex: 1,
    fontSize: 13,
    fontWeight: 600,
    color: '#ffffff'
}

export const bodyCell = {
    flex: 1,
    fontSize: 13,
    fontWeight: 500,
    color: '#2e2e2e'
}

export const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 12px'
}


export const PATIENT_STATUS = {
    NORMAL: 'NORMAL',
    DIET_CHANGED: 'DIET_CHANGED',
    DISCHARGED: 'DISCHARGED',
    // DECEASED: 'DECEASED'
}

export const DIET_STATUS = {
    UNCHANGED: 'UNCHANGED',
    UPDATED: 'UPDATED',
    STOPPED: 'STOPPED'
}

export const STATUS_CODES = {
    NORMAL: 'N',
    DIET_CHANGED: 'DC',
    DISCHARGED: 'D',
    // DECEASED: 'X'
}

export const PATIENT_STATUS_TO_CODE = {
    [PATIENT_STATUS.NORMAL]: STATUS_CODES.NORMAL,
    [PATIENT_STATUS.DIET_CHANGED]: STATUS_CODES.DIET_CHANGED,
    [PATIENT_STATUS.DISCHARGED]: STATUS_CODES.DISCHARGED,
    // [PATIENT_STATUS.DECEASED]: STATUS_CODES.DECEASED
}

export const getPatientStatus = (index) => {
    // if (index % 17 === 0) return PATIENT_STATUS.DECEASED
    if (index % 13 === 0) return PATIENT_STATUS.DISCHARGED
    if (index % 7 === 0) return PATIENT_STATUS.DIET_CHANGED
    return PATIENT_STATUS.NORMAL
}


export const STATUS_FILTERS = [
    { label: 'Normal', code: STATUS_CODES.NORMAL, color: 'success' },
    { label: 'Diet Updated', code: STATUS_CODES.DIET_CHANGED, color: 'warning' },
    { label: 'Discharged', code: STATUS_CODES.DISCHARGED, color: 'primary' },
    // { label: 'Deceased', code: STATUS_CODES.DECEASED, color: 'danger' }
]



export const STATUS_BORDER_COLOR = {
    [STATUS_CODES.NORMAL]: 'success',
    [STATUS_CODES.DIET_CHANGED]: 'warning',
    [STATUS_CODES.DISCHARGED]: 'primary',
    // [STATUS_CODES.DECEASED]: 'danger'
}


export const DeliveryData = Array.from({ length: 20 }).map((_, index) => {
    const bedNumber = index + 1;

    return {
        bed: `Bed-${String(bedNumber).padStart(2, "0")}`,
        ns_code: bedNumber % 2 === 0 ? "NS02" : "NS01",
        ns_name: bedNumber % 2 === 0 ? "ICU" : "General Ward",

        persons: [
            // ================= PATIENT =================
            {
                type: "patient",
                ptc_name: `Patient ${bedNumber}`,
                ptc_age: 40 + bedNumber,
                diet_name: bedNumber % 2 === 0 ? "Low Salt Diet" : "Diabetic Diet",
                mrd_no: `MRD10${bedNumber}`,
                ip_no: `IP50${bedNumber}`,

                meals: [
                    {
                        time: "Breakfast",
                        foods: [
                            { id: 1 + bedNumber, name: "Oats", qty: 1 },
                            { id: 2 + bedNumber, name: "Boiled Egg", qty: 1 }
                        ]
                    },
                    {
                        time: "Lunch",
                        foods: [
                            { id: 3 + bedNumber, name: "Rice", qty: 1 },
                            { id: 4 + bedNumber, name: "Veg Curry", qty: 1 }
                        ]
                    },
                    {
                        time: "Dinner",
                        foods: [
                            { id: 5 + bedNumber, name: "Chapati", qty: 2 }
                        ]
                    }
                ]
            },

            // ================= BYSTANDER =================
            {
                type: "bystander",
                ptc_name: `Bystander ${bedNumber}`,
                ptc_age: 25 + bedNumber,
                diet_name: "Regular Diet",
                mrd_no: null,
                ip_no: null,

                meals: [
                    {
                        time: "Breakfast",
                        foods: [
                            { id: 100 + bedNumber, name: "Idli", qty: 2 }
                        ]
                    },
                    {
                        time: "Lunch",
                        foods: [
                            { id: 200 + bedNumber, name: "Meals", qty: 1 }
                        ]
                    },
                    {
                        time: "Dinner",
                        foods: [
                            { id: 300 + bedNumber, name: "Chapati", qty: 2 }
                        ]
                    }
                ]
            }
        ]
    };
});




// export const groupMeals = (data, schedule = []) => {

//     if (!data || data.length === 0) return [];


//     const grouped = data.reduce((acc, item) => {

//         const key = item?.type_desc;
//         const foodId = item.item_id;


//         if (!acc[key]) {
//             acc[key] = [];
//         }


//         let existingFood = acc[key].find(
//             f => f.item_id === foodId
//         );


//         if (!existingFood) {


//             // find matching schedule
//             const scheduleDetail = schedule.find(
//                 s => s.type_id === item.type_id
//             );


//             existingFood = {

//                 item_id: item.item_id,
//                 item_name: item.item_name,
//                 category: item.category_name,
//                 description: item.description,

//                 qty: item.quantity,

//                 unit_code: item.unit_code,
//                 unit_id: item.unit_id,


//                 time_id: item.type_id,
//                 time_name: item.type_desc,


//                 // ADD SCHEDULE DATA HERE
//                 patient_schedule: scheduleDetail
//                     ? {
//                         patient_diet_id:
//                             scheduleDetail.patient_diet_id,

//                         plan_id:
//                             scheduleDetail.plan_id,

//                         process_date:
//                             scheduleDetail.process_date,

//                         schedule_status:
//                             scheduleDetail.schedule_status,

//                         diet_id:
//                             scheduleDetail.diet_id
//                     }
//                     : null,


//                 prices: []
//             };


//             acc[key].push(existingFood);
//         }



//         if (item?.price !== null) {

//             existingFood.prices.push({

//                 party_type_id:
//                     item.party_type_id,

//                 party_name:
//                     item.party_name,

//                 price:
//                     item.price,

//                 gst_rate:
//                     item.gst_rate,

//                 discount:
//                     item.discount,

//                 discount_rate:
//                     item.discount_rate
//             });

//         }


//         return acc;


//     }, {});



//     return Object.keys(grouped).map(key => ({

//         type: key,

//         foods: grouped[key],

//         // meal level schedule
//         schedule:
//             grouped[key]?.[0]?.patient_schedule || null

//     }));

// };


// export const groupMeals = (data, schedule = []) => {
//     if (!data || data.length === 0) return [];

//     const grouped = data.reduce((acc, item) => {
//         const key = item?.type_desc;
//         const foodId = item.item_id;

//         if (!acc[key]) {
//             acc[key] = [];
//         }

//         let existingFood = acc[key].find(
//             f => f.item_id === foodId
//         );

//         if (!existingFood) {

//             // Match schedule by meal type
//             const scheduleDetail = schedule.find(
//                 s => s.type_id === item.type_id
//             );

//             existingFood = {
//                 item_id: item.item_id,
//                 item_name: item.item_name,
//                 category: item.category_name,
//                 description: item.description,
//                 qty: item.quantity,
//                 unit_code: item.unit_code,
//                 unit_id: item.unit_id,
//                 time_id: item.type_id,
//                 time_name: item.type_desc,

//                 // Keep patient schedule details
//                 patient_schedule: scheduleDetail
//                     ? {
//                         patient_diet_id:
//                             scheduleDetail.patient_diet_id,
//                         plan_id:
//                             scheduleDetail.plan_id,
//                         process_date:
//                             scheduleDetail.process_date,
//                         schedule_status:
//                             scheduleDetail.schedule_status,
//                         diet_id:
//                             scheduleDetail.diet_id
//                     }
//                     : null,

//                 prices: []
//             };

//             acc[key].push(existingFood);
//         }

//         // Add party-wise price
//         if (item?.price !== null) {
//             existingFood.prices.push({
//                 party_type_id: item.party_type_id,
//                 party_name: item.party_name,
//                 price: item.price,
//                 gst_rate: item.gst_rate,
//                 discount: item.discount,
//                 discount_rate: item.discount_rate
//             });
//         }

//         return acc;
//     }, {});

//     return Object.keys(grouped)?.map(key => {
//         const firstFood = grouped[key]?.[0];

//         return {
//             type: key,
//             foods: grouped[key],

//             // Keep existing schedule mapping
//             schedule: firstFood?.patient_schedule || null,

//             // Add processing date at meal level
//             process_date:
//                 firstFood?.patient_schedule?.process_date || null
//         };
//     });
// };

// export const groupMeals = (data, schedule = []) => {
//     if (!data || data.length === 0) return [];

//     const grouped = data.reduce((acc, item) => {
//         const key = item?.type_desc;
//         const foodId = item.item_id;

//         if (!acc[key]) {
//             acc[key] = [];
//         }

//         let existingFood = acc[key].find(
//             f => f.item_id === foodId
//         );

//         if (!existingFood) {

//             // Match schedule by meal type AND process date
//             const scheduleDetail = schedule?.find(
//                 s =>
//                     s?.type_id === item.type_id &&
//                     s?.process_date?.split(" ")[0] ===
//                     item?.process_date?.split(" ")[0]
//             );

//             existingFood = {
//                 item_id: item.item_id,
//                 item_name: item.item_name,
//                 category: item.category_name,
//                 description: item.description,
//                 qty: item.quantity,
//                 unit_code: item.unit_code,
//                 unit_id: item.unit_id,
//                 time_id: item.type_id,
//                 time_name: item.type_desc,

//                 patient_schedule: scheduleDetail
//                     ? {
//                         patient_diet_id:
//                             scheduleDetail.patient_diet_id,
//                         plan_id:
//                             scheduleDetail.plan_id,
//                         process_date:
//                             scheduleDetail.process_date,
//                         schedule_status:
//                             scheduleDetail.schedule_status,
//                         diet_id:
//                             scheduleDetail.diet_id
//                     }
//                     : null,

//                 prices: []
//             };

//             acc[key].push(existingFood);
//         }

//         // Add party-wise price
//         if (item?.price !== null) {
//             existingFood.prices.push({
//                 party_type_id: item.party_type_id,
//                 party_name: item.party_name,
//                 price: item.price,
//                 gst_rate: item.gst_rate,
//                 discount: item.discount,
//                 discount_rate: item.discount_rate
//             });
//         }

//         return acc;
//     }, {});

//     return Object.keys(grouped)?.map(key => {
//         const firstFood = grouped[key]?.[0];

//         return {
//             type: key,
//             foods: grouped[key],

//             schedule: firstFood?.patient_schedule || null,

//             process_date:
//                 firstFood?.patient_schedule?.process_date || null
//         };
//     });
// };
export const groupMeals = (data, schedule = []) => {
    if (!data || data.length === 0) return [];

    const grouped = data.reduce((acc, item) => {
        const processDate = item?.process_date?.split(" ")[0];

        // IMPORTANT:
        // Group by BOTH process date and meal type
        const key = `${processDate}_${item?.type_desc}`;

        const foodId = item.item_id;

        if (!acc[key]) {
            acc[key] = [];
        }

        // Match schedule by meal type AND process date
        const scheduleDetail = schedule.find(
            s =>
                Number(s.type_id) === Number(item.type_id) &&
                s.process_date?.split(" ")[0] === processDate
        );

        if (!scheduleDetail) {
            return acc;
        }

        let existingFood = acc[key].find(
            f => f.item_id === foodId
        );

        if (!existingFood) {
            existingFood = {
                item_id: item.item_id,
                item_name: item.item_name,
                category: item.category_name,
                description: item.description,
                qty: item.quantity,
                unit_code: item.unit_code,
                unit_id: item.unit_id,
                time_id: item.type_id,
                time_name: item.type_desc,

                patient_schedule: {
                    patient_diet_id:
                        scheduleDetail.patient_diet_id,
                    plan_id:
                        scheduleDetail.plan_id,
                    process_date:
                        scheduleDetail.process_date,
                    schedule_status:
                        scheduleDetail.schedule_status,
                    diet_id:
                        scheduleDetail.diet_id
                },

                prices: []
            };

            acc[key].push(existingFood);
        }

        // Add party-wise price
        if (item?.price !== null) {
            existingFood.prices.push({
                party_type_id: item.party_type_id,
                party_name: item.party_name,
                price: item.price,
                gst_rate: item.gst_rate,
                discount: item.discount,
                discount_rate: item.discount_rate
            });
        }

        return acc;
    }, {});

    return Object.keys(grouped).map(key => {
        const firstFood = grouped[key]?.[0];

        return {
            // Still return only LUNCH, BREAKFAST etc.
            type: firstFood?.time_name || null,

            foods: grouped[key],

            schedule: firstFood?.patient_schedule || null,

            process_date:
                firstFood?.patient_schedule?.process_date || null
        };
    });
};

// hanlde session error here
export const handleAuthError = (err) => {
    if (err?.response?.status === 401) {
        warningNofity("Session expired. Please login again");

        localStorage.removeItem("app_auth");
        localStorage.removeItem("token");

        setTimeout(() => {
            window.location.href = "/";
        }, 1000);

        return true; // tells caller it was handled
    }

    return false;
};



//Managing Diet into a proper Structure For show the Previous Orders
// export const groupPreviousOrder = (data) => {
//     const ordersMap = new Map();

//     data.forEach(row => {
//         const {
//             canteen_order_id,
//             order_time,
//             order_status,
//             item_id,
//             item_name,
//             quantity,
//             price,
//             gst,
//             gst_amount
//         } = row;

//         // Create order if not exists
//         if (!ordersMap.has(canteen_order_id)) {
//             ordersMap.set(canteen_order_id, {
//                 canteen_order_id,
//                 order_time,
//                 order_status,
//                 items: []
//             });
//         }

//         const order = ordersMap.get(canteen_order_id);

//         // Push item into order
//         order.items.push({
//             item_id,
//             item_name,
//             quantity,
//             price,
//             gst,
//             gst_amount,
//             canteen_order_id
//         });
//     });

//     // Convert map → array
//     return Array.from(ordersMap.values());
// };


// export const groupPreviousOrder = (
//     canteenData = [],
//     dietData = [],
//     extraData = []
// ) => {
//     const ordersMap = new Map();

//     // 1 CREATE BASE FROM CANTEEN
//     canteenData.forEach(row => {
//         const {
//             canteen_order_id,
//             order_time,
//             order_status,
//             item_id,
//             item_name,
//             quantity,
//             price,
//             gst,
//             gst_amount,
//             canteen_order_item_id,
//             type_slno
//         } = row;

//         if (!canteen_order_id) return;

//         if (!ordersMap.has(canteen_order_id)) {
//             ordersMap.set(canteen_order_id, {
//                 canteen_order_id,
//                 order_time,
//                 order_status,
//                 order_remarks: order_remarks ?? null,
//                 diet_order_remark: null,

//                 is_urgent: false,
//                 items: []
//             });
//         }

//         const order = ordersMap.get(canteen_order_id);

//         order.is_urgent = order.is_urgent || Number(is_urgent) === 1;

//         order.items.push({
//             item_id,
//             item_name,
//             quantity: Number(quantity ?? 0),
//             price: Number(price ?? 0),
//             gst,
//             gst_amount,
//             canteen_order_item_id: canteen_order_item_id || null,
//             type_slno,

//             // unified structure
//             order_id: null,
//             order_detail_id: null,

//             type: "CANTEEN",
//             isExtra: false,
//             extra_order_id: null,
//             is_urgent: Number(is_urgent) === 1
//         });
//     });

//     // 2 MERGE EXTRA (BY item_id)
//     extraData.forEach(extra => {
//         const { item_id, quantity, extra_order_id } = extra;

//         const matchOrder = Array.from(ordersMap.values()).find(order =>
//             (order.items ?? [])?.some(item => item.item_id === item_id)
//         );

//         if (!matchOrder) return;

//         const existingItem = matchOrder.items.find(
//             item => item.item_id === item_id
//         );

//         if (existingItem) {
//             existingItem.isExtra = true;
//             existingItem.extra_order_id = extra_order_id;

//             existingItem.quantity = Number(quantity ?? existingItem.quantity);
//         }
//     });

//     // 3 MERGE DIET (IMPORTANT FIX: NO PUSH)
//     dietData.forEach(diet => {
//         const {
//             item_id,
//             order_id,
//             order_detail_id,
//             quantity,
//             diet_order_remark,
//             is_urgent
//         } = diet;

//         const matchOrder = Array.from(ordersMap.values()).find(order =>
//             (order.items ?? [])?.some(item => item.item_id === item_id)
//         );

//         if (!matchOrder) return;

//         const existingItem = matchOrder.items.find(
//             item => item.item_id === item_id
//         );

//         if (existingItem) {
//             existingItem.order_id = order_id;
//             existingItem.order_detail_id = order_detail_id;

//             // optional: sync quantity if diet is source of truth
//             existingItem.quantity = Number(quantity ?? existingItem.quantity);

//             existingItem.is_urgent =
//                 existingItem.is_urgent || Number(is_urgent) === 1;

//             matchOrder.diet_order_remark = diet_order_remark ?? null;

//             matchOrder.is_urgent =
//                 matchOrder.is_urgent || Number(is_urgent) === 1;
//         }
//     });

//     return Array.from(ordersMap.values());
// };


export const groupPreviousOrder = (
    canteenData = [],
    dietData = [],
    extraData = []
) => {
    const ordersMap = new Map();

    // Parse emergency details safely
    const parseEmergency = (details) => {
        if (!details) return [];

        try {
            const parsed =
                typeof details === "string"
                    ? JSON.parse(details)
                    : details;

            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    };

    // Remove duplicate emergency records
    const mergeEmergency = (...lists) => {
        const emergencyMap = new Map();

        lists.flat().forEach(emergency => {
            if (emergency?.emergency_id != null) {
                emergencyMap.set(
                    emergency.emergency_id,
                    emergency
                );
            }
        });

        return Array.from(emergencyMap.values());
    };

    // 1. CREATE BASE FROM CANTEEN
    canteenData.forEach(row => {
        const {
            canteen_order_id,
            order_time,
            order_status,
            order_remarks,
            item_id,
            item_name,
            quantity,
            price,
            gst,
            gst_amount,
            canteen_order_item_id,
            type_slno,
            is_urgent,
            emergency_details,
            type_desc,
            expected_delivery_date,
            em_name,
            collected_by
        } = row;

        if (!canteen_order_id) return;

        if (!ordersMap.has(canteen_order_id)) {
            ordersMap.set(canteen_order_id, {
                canteen_order_id,
                order_time,
                order_status,
                em_name,
                collected_by,
                order_remarks: order_remarks ?? null,
                expected_delivery_date,
                diet_order_remark: null,
                is_urgent: false,
                emergency_details: [],
                items: []
            });
        }

        const order = ordersMap.get(canteen_order_id);

        const emergencies = parseEmergency(emergency_details);

        order.is_urgent =
            order.is_urgent || Number(is_urgent) === 1;

        // Collect ALL emergency records at order level
        order.emergency_details = mergeEmergency(
            order.emergency_details,
            emergencies
        );

        order.items.push({
            item_id,
            item_name,
            quantity: Number(quantity ?? 0),
            price: Number(price ?? 0),
            gst,
            gst_amount,
            canteen_order_item_id: canteen_order_item_id || null,
            type_slno,
            type_desc,

            order_id: null,
            order_detail_id: null,

            type: "CANTEEN",
            isExtra: false,
            extra_order_id: null,
            expected_delivery_date: expected_delivery_date,

            is_urgent: Number(is_urgent) === 1,
            emergency_details: emergencies
        });
    });

    // 2. MERGE EXTRA
    extraData.forEach(extra => {
        const { item_id, quantity, extra_order_id } = extra;

        const matchOrder = Array.from(ordersMap.values()).find(order =>
            order.items?.some(item =>
                Number(item.item_id) === Number(item_id)
            )
        );

        if (!matchOrder) return;

        const existingItem = matchOrder.items.find(
            item => Number(item.item_id) === Number(item_id)
        );

        if (existingItem) {
            existingItem.isExtra = true;
            existingItem.extra_order_id = extra_order_id;
            existingItem.quantity = Number(
                quantity ?? existingItem.quantity
            );
        }
    });

    // 3. MERGE DIET
    dietData.forEach(diet => {
        const {
            item_id,
            order_id,
            order_detail_id,
            quantity,
            diet_order_remark,
            is_urgent,
            emergency_details
        } = diet;

        const matchOrder = Array.from(ordersMap.values()).find(order =>
            order.items?.some(item =>
                Number(item.item_id) === Number(item_id)
            )
        );

        if (!matchOrder) return;

        const existingItem = matchOrder.items.find(
            item => Number(item.item_id) === Number(item_id)
        );

        if (!existingItem) return;

        existingItem.order_id = order_id;
        existingItem.order_detail_id = order_detail_id;

        existingItem.quantity = Number(
            quantity ?? existingItem.quantity
        );

        const dietEmergencies = parseEmergency(emergency_details);

        existingItem.is_urgent =
            existingItem.is_urgent || Number(is_urgent) === 1;

        existingItem.emergency_details = mergeEmergency(
            existingItem.emergency_details,
            dietEmergencies
        );

        matchOrder.diet_order_remark =
            diet_order_remark ?? matchOrder.diet_order_remark;

        matchOrder.is_urgent =
            matchOrder.is_urgent || Number(is_urgent) === 1;

        matchOrder.emergency_details = mergeEmergency(
            matchOrder.emergency_details,
            dietEmergencies
        );
    });

    return Array.from(ordersMap.values());
};



// group the arrray of data based on their rendering structure
export const groupByPatient = (data) => {

    // Return empty array if input is null or undefined
    if (!data) return [];

    // Map to group data by patient_id
    // Key: patient_id, Value: patient object with nested orders
    const patientMap = new Map();

    data.forEach(row => {
        const pId = row.patient_id;
        const oId = row.order_id;
        const dId = row.diet_type_id;

        // Create patient entry if it does not exist
        if (!patientMap.has(pId)) {
            patientMap.set(pId, {
                patient_id: pId,
                patient_name: row.patient_name,
                ip_no: row.fb_ip_no,
                mrd_no: row.fb_pt_no,
                nurse_station_name: row.nurse_station_name || null,
                diet_name: row.diet_name,
                room_no: row.bed_no || null,
                diet_plan_id: row.plan_id,
                ordersMap: new Map() // Nested map for grouping orders
            });
        }

        // Retrieve patient object
        const patient = patientMap.get(pId);

        // Create order entry under the patient if it does not exist
        if (!patient.ordersMap.has(oId)) {
            patient.ordersMap.set(oId, {
                order_id: oId,
                order_status: row.order_status,
                foodsMap: new Map() // Nested map for grouping diet types
            });
        }

        // Retrieve order object
        const order = patient.ordersMap.get(oId);

        // Create diet group under the order if it does not exist
        if (!order.foodsMap.has(dId)) {
            order.foodsMap.set(dId, {
                diet_type_id: dId,
                diet_type_name: row.diet_type_name,
                items: [] // Array to store food items
            });
        }

        // Add item to the corresponding diet group
        order.foodsMap.get(dId).items.push({
            item_id: row.item_id,
            item_name: row.item_name,
            quantity: row.quantity,
            unit_code: row.unit_code,
            description: row.description,
        });
    });

    // Convert Maps to arrays for final output
    // ordersMap → orders array
    // foodsMap → foods array
    return [...patientMap.values()].map(patient => ({
        patient_id: patient.patient_id,
        patient_name: patient.patient_name,
        ip_no: patient.ip_no,
        nurse_station_name: patient.nurse_station_name,
        room_no: patient.room_no,
        mrd_no: patient.mrd_no,
        diet_name: patient.diet_name,
        diet_plan_id: patient.diet_plan_id,
        orders: [...patient.ordersMap.values()].map(order => ({
            order_id: order.order_id,
            order_status: order.order_status,
            foods: [...order.foodsMap.values()]
        }))
    }));
};

export const getBgColor = (type) => {
    switch (type) {
        case "EXTRA":
            return "#e74c3c"; // red
        case "DIET":
            return "#27ae60"; // green
        case "CANTEEN":
            return "#2980b9"; // blue
        default:
            return "#7f8c8d"; // fallback gray
    }
};

export const getItemType = (item) => {
    if (item?.extra_order_id !== null) return "EXTRA";
    if (item?.order_detail_id !== null) return "DIET";
    return item?.type;
};

export const prepareBillingPayload = ({
    patient,
    items,
    createdBy,
}) => {

    const total_amount = items.reduce(
        (sum, item) => sum + Number(item.net_amount || 0),
        0
    );

    return {
        patient_id: patient.patient_id,
        admission_id: patient.admission_id,
        created_by: createdBy,
        total_amount,

        items: items.map(item => ({

            // Source Reference
            reference_id: item.bill_id,
            reference_table:
                item.billing_type === "DIET_ORDER"
                    ? "diet_meal_charge"
                    : "canteen_order_ledger",

            billing_type: item.billing_type,

            category_id:
                item.billing_type === "DIET_ORDER"
                    ? 1
                    : 2,

            description:
                item.billing_type === "DIET_ORDER"
                    ? `Diet Package - ${item.meal_name}`
                    : item.item_name,

            item_id: item.item_id ?? null,

            quantity: Number(item.quantity),

            rate: Number(item.unit_rate),

            gst: Number(item.gst_rate),

            gst_amount: Number(item.gst_amount),

            discount: Number(item.discount ?? 0),

            amount: Number(item.net_amount),

            service_date: item.created_at,
        })),
    };

};


export const groupMealsByProcessDate = (meals = []) => {
    const grouped = meals?.reduce((acc, meal) => {
        const processDate = meal?.process_date?.split(" ")[0];

        if (!processDate) return acc;

        if (!acc[processDate]) {
            acc[processDate] = [];
        }

        acc[processDate].push(meal);

        return acc;
    }, {});

    // Sort process dates: earliest date first
    return Object.keys(grouped)
        .sort((a, b) => new Date(a) - new Date(b))
        .reduce((acc, date) => {
            acc[date] = grouped[date];
            return acc;
        }, {});
};


export const PatientstatusConfig = {
    // ADMISSION
    ADM: {
        label: 'Admitted',
        shortLabel: 'ADM',
        color: '#1565c0',
        bgColor: '#e3f2fd',
        borderColor: '#64b5f6',
        icon: <MdPersonAddAlt size={18} />,
        active: true
    },

    // BILLING ON PROCESS
    DBP: {
        label: 'Billing on Process',
        shortLabel: 'DBP',
        color: '#1976d2',
        bgColor: '#eaf3ff',
        borderColor: '#90caf9',
        icon: <MdReceiptLong size={18} />,
        active: true
    },

    // BILLING COMPLETED
    DBC: {
        label: 'Billing Completed',
        shortLabel: 'DBC',
        color: '#2e7d32',
        bgColor: '#edf7ed',
        borderColor: '#81c784',
        icon: <MdCheckCircle size={18} />,
        active: true
    },

    // DISCHARGE SUMMARY ON PROCESS
    DSP: {
        label: 'Discharge Summary on Process',
        shortLabel: 'DSP',
        color: '#ed6c02',
        bgColor: '#fff4e5',
        borderColor: '#ffb74d',
        icon: <MdDescription size={18} />,
        active: true
    },

    // DISCHARGE SUMMARY COMPLETED
    DSC: {
        label: 'Discharge Summary Completed',
        shortLabel: 'DSC',
        color: '#7b1fa2',
        bgColor: '#f6eefa',
        borderColor: '#ba68c8',
        icon: <MdAssignmentTurnedIn size={18} />,
        active: true
    },

    // PATIENT CHECKED OUT
    PCO: {
        label: 'Patient Checked Out',
        shortLabel: 'PCO',
        color: '#757575',
        bgColor: '#eeeeee',
        borderColor: '#bdbdbd',
        icon: <MdPersonOff size={18} />,
        active: false
    },

};



export const DELIVERY_STATUS_COLORS = {
    DELIVERED: {
        bg: "#E8F7EC",
        color: "#16803C",
    },
    PICKEDUP: {
        bg: "#FFF3D6",
        color: "#996500",
    },
    PENDING: {
        bg: "#F1F1ED",
        color: "#666666",
    },
    PREPARED: {
        bg: "#E8F1FF",
        color: "#245DB5",
    },
    PARTIAL: {
        bg: "#FFF0DF",
        color: "#B35B00",
    },
    RETURNED: {
        bg: "#FCE8E8",
        color: "#B42318",
    },
    UNDELIVERED: {
        bg: "#FCE8E8",
        color: "#B42318",
    },
    CANCELLED: {
        bg: "#F1F1ED",
        color: "#777777",
    },
    SKIPPED: {
        bg: "#F1F1ED",
        color: "#777777",
    },
    UNKNOWN: {
        bg: "#F1F1ED",
        color: "#777777",
    },
};

export const assessmentTypes = [
    {
        id: "NUTRITION (GENERAL)",
        title: "NUTRITION (GENERAL)",
        description: "Evaluate the patient's nutritional status, dietary habits, and overall health to develop an appropriate nutrition care plan.",
        icon: ClipboardList,
        goto: '/dietitian/general'
    },
    {
        id: "NUTRITION (PEDIATRICS)",
        title: "NUTRITION (PEDIATRICS)",
        description: "Monitor the child's nutritional progress, growth patterns, dietary intake, and response to nutrition interventions.",
        icon: Activity,
        goto: '/dietitian/pediatric'
    },
    {
        id: "NUTRITION (OBG)",
        title: "NUTRITION (OBG)",
        description: "Assess maternal nutritional requirements, dietary habits, and health status to support maternal and fetal well-being.",
        icon: HeartPulse,
        goto: '/dietitian/obj'
    },
    {
        id: "DIETITIAN",
        title: "DIETITIAN",
        description: "Record nutrition counselling, dietary recommendations, and health education provided to patients and their family members.",
        icon: UserRound,
        goto: '/dietitian/pef'
    },
];


export const formatDate = (value) => {
    if (!value) return "-";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "-";

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

export const formatDateTime = (value) => {
    if (!value) return null;

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return null;

    return date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
};


export const formatAmount = (value) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
    }).format(Number(value || 0));


export const normalizeDate = (date) =>
    date ? String(date).split(" ")[0] : null;


export const isValidEmployeeId = (id) => {
    if (
        id === null ||
        id === undefined ||
        String(id).trim() === "" ||
        ["null", "undefined"].includes(String(id).trim().toLowerCase())
    ) {
        return false;
    }

    const employeeId = Number(id);

    return Number.isInteger(employeeId) && employeeId > 0;
};



const DIETITIAN_CSS = `
.dt-apple, .dt-board, .dt-eye, .dt-dot { transform-box: fill-box; transform-origin: center; }
.dt-apple { animation: dt-bob 2.4s ease-in-out infinite; }
.dt-board { animation: dt-float 3.2s ease-in-out infinite; }
.dt-line  { stroke-dasharray: 100; animation: dt-write 4s ease-in-out infinite; }
.dt-eye   { animation: dt-blink 4s infinite; }
.dt-dot   { animation: dt-pulse 2s ease-in-out infinite; }
@keyframes dt-bob   { 50% { transform: translateY(-4px) rotate(-8deg); } }
@keyframes dt-float { 50% { transform: translateY(-3px) rotate(2deg); } }
@keyframes dt-write { 0% { stroke-dashoffset: 100; } 45%, 100% { stroke-dashoffset: 0; } }
@keyframes dt-blink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
@keyframes dt-pulse { 50% { transform: scale(1.6); opacity: 0.5; } }
@media (prefers-reduced-motion: reduce) {
  .dt-apple, .dt-board, .dt-line, .dt-eye, .dt-dot { animation: none; }
}
`;

const ROOM_SERVICE_CSS = `
.rs-bell, .rs-food, .rs-eye { transform-box: fill-box; }
.rs-bell  { transform-origin: 50% 0%; animation: rs-ring 3s ease-in-out infinite; }
.rs-food  { transform-origin: 50% 100%; animation: rs-bounce 2s ease-in-out infinite; }
.rs-eye   { transform-origin: center; animation: rs-blink 4.5s infinite; }
.rs-steam { opacity: 0; animation: rs-steam 2.4s ease-out infinite; }
@keyframes rs-ring {
  0%, 50%, 100% { transform: rotate(0); }
  10% { transform: rotate(10deg); }
  20% { transform: rotate(-9deg); }
  30% { transform: rotate(6deg); }
  40% { transform: rotate(-3deg); }
}
@keyframes rs-bounce { 50% { transform: scale(1.04, 1.1); } }
@keyframes rs-blink  { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
@keyframes rs-steam {
  0% { transform: translateY(3px); opacity: 0; }
  40% { opacity: 0.8; }
  100% { transform: translateY(-8px); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .rs-bell, .rs-food, .rs-eye, .rs-steam { animation: none; }
}
`;

export const DEPARTMENTS = [
    {
        id: "DIETITIAN",
        title: "Dietitian",
        description: "Nutrition and diet management",
        color: "#16834A",
        background: "#EAF6EF",
        path: "/dietitian",

        illustration: (
            <svg
                viewBox="0 0 120 100"
                width="100%"
                height="100%"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <style>{DIETITIAN_CSS}</style>

                {/* Background */}
                <circle cx="60" cy="50" r="44" fill="#D1FAE5" />

                {/* Decorative elements */}
                <circle className="dt-dot" cx="15" cy="20" r="3" fill="#86CFA4" />
                <circle className="dt-dot" style={{ animationDelay: "1s" }} cx="104" cy="78" r="4" fill="#86CFA4" />

                {/* Hair behind head */}
                <path d="M34 39C30 19 42 12 53 15C68 17 72 31 65 49L62 66H35L34 39Z" fill="#49352D" />

                {/* Hair bun */}
                <circle cx="60" cy="17" r="10" fill="#49352D" />
                <path d="M53 15Q61 7 67 17" stroke="#725143" strokeWidth="2" />

                {/* Neck */}
                <rect x="43" y="55" width="15" height="14" rx="6" fill="#E9AD85" />

                {/* Face */}
                <path d="M35 35C35 23 43 19 51 19C62 19 66 28 65 40L63 51C61 60 54 65 49 65C41 65 35 56 35 47V35Z" fill="#F4C09B" />

                {/* Hair front */}
                <path d="M34 39C32 23 42 13 54 17C64 19 69 29 65 39C61 34 57 29 55 27C49 35 41 36 34 39Z" fill="#49352D" />

                {/* Face details */}
                <path d="M40 43H45" stroke="#49352D" strokeWidth="2" strokeLinecap="round" />
                <path d="M55 43H60" stroke="#49352D" strokeWidth="2" strokeLinecap="round" />
                <circle className="dt-eye" cx="43" cy="46" r="1.2" fill="#49352D" />
                <circle className="dt-eye" cx="57" cy="46" r="1.2" fill="#49352D" />
                <path d="M45 54Q50 59 56 54" stroke="#B65F55" strokeWidth="1.8" strokeLinecap="round" />

                {/* Earrings */}
                <circle cx="35" cy="48" r="2" fill="#D4A017" />
                <circle cx="65" cy="48" r="2" fill="#D4A017" />

                {/* Body / white coat */}
                <path d="M18 96C20 76 31 66 45 64L50 72L56 64C72 66 83 78 86 96H18Z" fill="#FFFFFF" stroke="#16834A" strokeWidth="1.5" />

                {/* Coat collar */}
                <path d="M40 65L50 78L44 88L34 67Z" fill="#E5F3EA" />
                <path d="M59 65L50 78L57 88L67 67Z" fill="#E5F3EA" />

                {/* Coat center */}
                <path d="M50 78V96" stroke="#16834A" strokeWidth="1.5" />
                <circle cx="53" cy="83" r="1.3" fill="#16834A" />
                <circle cx="53" cy="89" r="1.3" fill="#16834A" />

                {/* Clipboard */}
                <g className="dt-board">
                    <rect x="75" y="34" width="30" height="43" rx="4" fill="#FFFFFF" stroke="#16834A" strokeWidth="1.5" />
                    <rect x="83" y="30" width="14" height="7" rx="2" fill="#16834A" />
                    {["M81 47H99", "M81 54H96", "M81 61H99"].map((d, i) => (
                        <path
                            key={d}
                            className="dt-line"
                            style={{ animationDelay: `${i * 0.3}s` }}
                            pathLength="100"
                            d={d}
                            stroke="#86CFA4"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    ))}
                </g>

                {/* Small apple */}
                <g className="dt-apple">
                    <path d="M9 58C2 48 15 42 22 49C29 42 39 48 35 59C31 73 15 76 9 58Z" fill="#EF4444" />
                    <path d="M22 47Q20 40 26 37" stroke="#166534" strokeWidth="2" />
                    <path d="M23 42Q15 35 13 42Q19 48 23 42Z" fill="#22C55E" />
                </g>
            </svg>
        ),
    },
    {
        id: "ROOM_SERVICE",
        title: "Room Service",
        description: "Patient meal and service management",
        color: "#2563A6",
        background: "#EBF2FA",
        path: "/dashboard",
        illustration: (
            <svg viewBox="0 0 120 100" width="100%" height="100%" fill="none">
                <style>{ROOM_SERVICE_CSS}</style>

                <circle cx="60" cy="50" r="44" fill="#DBEAFE" />

                {/* Serving bell */}
                <g className="rs-bell">
                    <path d="M72 32C72 24 78 18 85 18C92 18 98 24 98 32" stroke="#2563A6" strokeWidth="3" />
                    <path d="M68 35H102L97 43H73L68 35Z" fill="#3B82F6" />
                    <circle cx="85" cy="47" r="3" fill="#2563A6" />
                </g>

                {/* Person */}
                <path d="M13 91C16 70 27 60 43 60C59 60 67 72 69 91" fill="#2563A6" />
                <path d="M26 38C26 25 34 17 44 17C55 17 61 26 61 38V47C61 59 53 65 44 65C34 65 26 57 26 47V38Z" fill="#F4BE91" />
                <path d="M25 39C22 21 35 12 48 14C60 17 64 28 60 41L54 32C44 37 34 39 26 44Z" fill="#334155" />
                <circle className="rs-eye" cx="36" cy="42" r="1.5" fill="#334155" />
                <circle className="rs-eye" cx="50" cy="42" r="1.5" fill="#334155" />
                <path d="M37 51Q43 56 49 51" stroke="#A85545" strokeWidth="1.5" strokeLinecap="round" />

                {/* Serving plate */}
                <ellipse cx="80" cy="73" rx="32" ry="9" fill="white" />
                <ellipse cx="80" cy="71" rx="24" ry="6" fill="#BFDBFE" />
                <g className="rs-food">
                    <path d="M68 70Q66 60 75 64Q82 55 88 65Q97 62 94 72Z" fill="#F59E0B" />
                    <circle cx="77" cy="65" r="3" fill="#22C55E" />
                    <circle cx="88" cy="68" r="2.5" fill="#EF4444" />
                </g>

                {/* Steam */}
                {["M74 58q-3-3 0-6t0-6", "M83 55q-3-3 0-6t0-6", "M92 58q-3-3 0-6t0-6"].map((d, i) => (
                    <path
                        key={d}
                        className="rs-steam"
                        style={{ animationDelay: `${i * 0.6}s` }}
                        d={d}
                        stroke="#60A5FA"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                ))}
            </svg>
        ),
    },
];
