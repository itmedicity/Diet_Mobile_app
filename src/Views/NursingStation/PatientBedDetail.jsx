import { Box, Divider, Typography } from "@mui/joy";
import React, { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import NursingStaionHeader from "./NursingStaionHeader";
import PatientBystanderToggle from "../../components/PatientBystanderToogle";
import PatientInfoCard from "../../components/PatientInfoCard";
import TextComponent from "../../components/TextComponent";
import FoodItemAddCard from "../../components/FoodItemAddCard";
import SpecialMealSelectScollBox from "../../components/SpecialMealSelectScollBox";

import {
  buildBystanderCategories,
  EmpauthId,
  filterFoodsByType,
  warningNofity
} from "../Constant/Constant";
import BottomFloatingPanel from "../../components/BottomFloatingPanel";
import ActiveTabOverlay from "../../components/ActiveTabOverlay";
import BottomListTab from "../../components/BottomListTab";
import {
  useAllFoodAndBeverage,
  useAllPateinetFoodDetail,
  useCustomerPreviousCanteenOrder,
  useDietPlanRemarkDetails,
  usePatientPlanFoodDetails,
  useProductionBatchDetails
} from "../../CommonData/UseQuery";
import { groupMeals, groupMealsByProcessDate } from "../../CommonData/Common";
import FloatingOrderTaking from "../../components/FloatingOrderTaking";
import OrderTakingPanel from "./Component/OrderTakingPanel";
import EmptyDietState from "./Component/EmptyDietState";
import { IconMap } from "./Component/TrendingIcons";
import CategoryIcon from '@mui/icons-material/Category';
import DietPlanRemark from "./Component/DietPlanRemark";
import BystanderItemSearch from "./Component/BystanderItemSearch";
import PizzaLoader from "../../components/PizzaLoader";
import DietCollectionAttempt from "./Component/DietCollectionAttempt";
import { getFoodItemGroupIcon, DEFAULT_FOOD_GROUP_ICON } from "../../CommonData/ItemIcon";


const PatientBedDetail = () => {

  const location = useLocation();

  const { BedName, stationname, template_id, fullDetail } = location.state || {};
  const [selected, setSelected] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState(0);
  const [selectedItemGroup, setSelectedItemGroup] = useState(0);
  const [activeTab, setActiveTab] = useState(null);
  const [openOrderPanel, setOpenOrderPanel] = useState(false);
  const [showCollectionAttempt, setShowCollectionAttempt] = useState(false);
  const empId = EmpauthId();

  //  FIXED: separate states
  const [patientFoods, setPatientFoods] = useState({});
  const [bystanderFoods, setBystanderFoods] = useState({});

  const [bystanderSearch, setBystanderSearch] = useState("");

  //  FIXED: dynamic state selection
  const assignedFoods = selected?.party_name === "PATIENT" ? patientFoods : bystanderFoods;

  const setAssignedFoods = selected?.party_name === "PATIENT" ? setPatientFoods : setBystanderFoods;

  const [showConfirmation, setShowConfirmation] = useState(false);

  const { data: FetchPlanFoodDetail = [],
    isLoading: loadingfoodDetails
  } = usePatientPlanFoodDetails(fullDetail?.plan_id);

  const { data: DietPlanRemarkDetails = [] } = useDietPlanRemarkDetails(fullDetail?.plan_id);


  const {
    data: productionDetails = [],
  } = useProductionBatchDetails(empId);

  const ActiveProdcutionBatchDetail = productionDetails?.filter(
    item => String(item?.batch_status) === "ACTIVE"
  ) || [];

  const { data: ExistFoodDetail = [],
    isLoading: LoadingBystanderFooddetail
  } = useAllFoodAndBeverage(true);

  const { data: PreviousOrders = [] } =
    useCustomerPreviousCanteenOrder(fullDetail?.ip_no, selected?.party_type_id);

  const typeIds = useMemo(() => {
    if (!FetchPlanFoodDetail?.length) return [];

    return FetchPlanFoodDetail?.map(item => item.type_id);
  }, [FetchPlanFoodDetail]);


  const {
    data: FetchAllTemplateId = [],
    isLoading: loadingTemplate
  } = useAllPateinetFoodDetail(template_id, typeIds);

  const FinalMappingTemplateFood = useMemo(() => {
    return groupMeals(
      FetchAllTemplateId,
      FetchPlanFoodDetail
    );
  }, [
    FetchAllTemplateId,
    FetchPlanFoodDetail
  ]);


  const TemplateLoading = loadingTemplate || loadingfoodDetails || LoadingBystanderFooddetail;

  const ProcessDateGroupedMeals = useMemo(() => {
    return groupMealsByProcessDate(FinalMappingTemplateFood);
  }, [FinalMappingTemplateFood]);


  const handleOpen = (value) => {
    setActiveTab(value);
  };


  const handleClose = () => {
    setShowConfirmation(false);
    setActiveTab(null);
  };


  const handleToggleFood = (food) => {

    // skip time check for bystander
    const isBystander = selected?.party_name === "BYSTANDER";

    const timeKey = isBystander ? "BYSTANDER" : food.time_id;

    if (!isBystander && !timeKey) {
      return warningNofity("Missing time_id in food");
    }

    setAssignedFoods((prev) => {

      const existingTime = prev[timeKey];

      if (!existingTime) {
        return {
          ...prev,
          [timeKey]: {
            time_name: isBystander
              ? "BYSTANDER"
              : food.time_name,
            foods: [{ ...food, qty: food.qty ?? 1 }],
          },
        };
      }

      const isAlreadyAssigned = existingTime?.foods.find(
        (f) => f.item_id === food.item_id
      );

      if (isAlreadyAssigned) {

        const updatedFoods = existingTime.foods.filter(
          (f) => f.item_id !== food.item_id
        );

        if (updatedFoods.length === 0) {

          const {
            [timeKey]: removedTime,
            ...remaining
          } = prev;

          return remaining;
        }

        return {
          ...prev,
          [timeKey]: {
            ...existingTime,
            foods: updatedFoods,
          },
        };
      }

      return {
        ...prev,
        [timeKey]: {
          ...existingTime,
          foods: [
            ...existingTime.foods,
            { ...food, qty: food.qty ?? 1 }
          ],
        },
      };
    });
  };



  const handleIncrement = (timeId, foodId) => {
    setAssignedFoods((prev) => ({
      ...prev,
      [timeId]: {
        ...prev[timeId],
        foods: prev[timeId].foods.map((f) =>
          f.item_id === foodId ? { ...f, qty: f.qty + 1 } : f
        ),
      },
    }));
  };


  const handleDecrement = (timeId, foodId) => {
    setAssignedFoods((prev) => ({
      ...prev,
      [timeId]: {
        ...prev[timeId],
        foods: prev[timeId].foods.map((f) =>
          f.item_id === foodId && f.qty > 1
            ? { ...f, qty: f.qty - 1 }
            : f
        ),
      },
    }));
  };

  const filteredFoods = useMemo(() => {
    return filterFoodsByType(ExistFoodDetail, selectedFilter, selectedItemGroup);
  }, [ExistFoodDetail, selectedFilter, selectedItemGroup]);


  const handleToggleUrgent = (timeId, itemId) => {
    setAssignedFoods((prev) => ({
      ...prev,
      [timeId]: {
        ...prev[timeId],
        foods: (prev[timeId]?.foods || []).map((food) =>
          Number(food.item_id) === Number(itemId)
            ? { ...food, is_urgent: !food.is_urgent }
            : food
        ),
      },
    }));
  };


  const categorizedFoods = useMemo(() => {

    if (selected?.party_name !== "BYSTANDER") {
      return null;
    }

    const search = bystanderSearch?.trim().toLowerCase();

    const searchedFoods = search
      ? filteredFoods.filter((item) => {

        const itemName =
          item?.item_name?.toString().toLowerCase() || "";

        const itemCode =
          item?.item_code?.toString().toLowerCase() || "";

        return (
          itemName.includes(search) ||
          itemCode.includes(search)
        );
      })
      : filteredFoods;

    return buildBystanderCategories(searchedFoods);

  }, [
    selected,
    filteredFoods,
    bystanderSearch
  ]);


  //  Check localStorage for previous orders
  const hasOrders = useMemo(() => {
    return PreviousOrders && PreviousOrders?.length > 0;
  }, [PreviousOrders]);


  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", bgcolor: "#fff" }}>

      <NursingStaionHeader stationname={stationname} bed={BedName} />

      {TemplateLoading && <PizzaLoader />}

      <Box sx={{ flex: 1, px: 2, overflowY: "auto", pb: "120px", transition: "0.3s ease", filter: activeTab ? "blur(4px) brightness(0.95)" : "none" }}>
        <Box sx={{ position: "sticky", top: 0, zIndex: 10, bgcolor: "#ffffff", pt: 2, pb: 2 }}>
          <PatientBystanderToggle selected={selected} setSelected={setSelected} />
          {
            selected?.party_name === "PATIENT" ? (
              <PatientInfoCard
                PatientDetail={fullDetail}
                onReportFailure={() => {
                  setShowCollectionAttempt(true);
                }}
              />
            ) : (
              <SpecialMealSelectScollBox
                selectedFilter={selectedFilter}
                setSelectedFilter={setSelectedFilter}
                selectedItemGroup={selectedItemGroup}
                setSelectedItemGroup={setSelectedItemGroup}
              />
            )}
        </Box>
        {
          selected?.party_name === "PATIENT" &&
          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: "center",
            flexDirection: 'column'
          }}>
            <DietPlanRemark details={DietPlanRemarkDetails} />
          </Box>
        }

        <Box sx={{ mt: 2 }}>
          {
            selected?.party_name === "PATIENT" && (
              Object.keys(ProcessDateGroupedMeals)?.length > 0 ? (
                Object.entries(ProcessDateGroupedMeals)?.map(
                  ([processDate, meals]) => (
                    <Box key={processDate} sx={{ mb: 4 }}>

                      {/* PROCESS DATE */}
                      <TextComponent
                        color="#0b0b0b"
                        value={processDate}
                        size={17}
                        weight={800}
                      />

                      <Divider sx={{ my: 1.5 }} />

                      {/* MEALS UNDER THIS PROCESS DATE */}
                      {
                        meals?.map((time) => {
                          const MatchedTime = ActiveProdcutionBatchDetail?.find(
                            (item) =>
                              item?.type_desc === time.type &&
                              item?.production_date?.split(" ")[0] === processDate
                          );

                          return (
                            <Box key={time.type} sx={{ mb: 3 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <TextComponent
                                  color="#0b0b0b"
                                  value={time.type}
                                  size={16}
                                  weight={800}
                                />

                                {MatchedTime && (
                                  <Box
                                    sx={{
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: 0.6,
                                      px: 1.2,
                                      py: 0.5,
                                      borderRadius: "20px",
                                      bgcolor: "#E8F7EE",
                                      border: "1px solid #C5EAD2",
                                    }}
                                  >
                                    <Box
                                      sx={{
                                        width: 7,
                                        height: 7,
                                        borderRadius: "50%",
                                        bgcolor: "#16A34A",
                                      }}
                                    />

                                    <Typography
                                      sx={{
                                        fontSize: 10,
                                        fontWeight: 800,
                                        color: "#15803D",
                                        letterSpacing: 0.5,
                                      }}
                                    >
                                      OPEN BATCH
                                    </Typography>
                                  </Box>
                                )}
                              </Box>
                              <Divider sx={{ my: 1 }} />

                              {time.foods.map((food) => {
                                const assignedTime =
                                  assignedFoods[food?.time_id];

                                const assignedFood =
                                  assignedTime?.foods?.find(
                                    (f) =>
                                      f?.item_id === food?.item_id
                                  );

                                return (
                                  <FoodItemAddCard
                                    key={food?.item_id}
                                    foodDetail={food}
                                    assignedFood={assignedFood}
                                    onClick={() =>
                                      handleToggleFood(food)
                                    }
                                    onIncrement={() =>
                                      handleIncrement(
                                        food?.time_id,
                                        food?.item_id
                                      )
                                    }
                                    onDecrement={() =>
                                      handleDecrement(
                                        food?.time_id,
                                        food?.item_id
                                      )
                                    }
                                  />
                                );
                              })}
                            </Box>
                          )
                        })}
                    </Box>
                  )
                )
              ) : (
                <EmptyDietState />
              )
            )
          }


          {
            selected?.party_name === "BYSTANDER" && (
              <>
                <BystanderItemSearch
                  value={bystanderSearch}
                  onChange={setBystanderSearch}
                />
                {categorizedFoods &&
                  Object.entries(categorizedFoods)?.map(([category, value]) => {
                    const foods = value;
                    const firstFood = foods?.[0];
                    const title =
                      firstFood?.highlight_title || category;
                    const color =
                      firstFood?.color_code;

                    const icon =
                      firstFood?.highlight_icon;
                    if (!foods?.length) return null;
                    const DynamicIcon =
                      IconMap[icon] || CategoryIcon;



                    return (
                      <Box key={category} sx={{ mb: 3 }}>

                        {/* HEADER */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1
                          }}
                        >

                          {/* ICON */}
                          {DynamicIcon && (
                            <DynamicIcon
                              sx={{
                                color: color,
                                fontSize: 20
                              }}
                            />
                          )}

                          <TextComponent
                            value={title}
                            size={15}
                            weight={800}
                            color={color}
                          />
                        </Box>

                        <Divider sx={{ my: 1 }} />

                        {/* FOODS */}
                        {foods?.map((food) => {
                          const timeKey =
                            selected?.party_name === "BYSTANDER"
                              ? "BYSTANDER"
                              : food.time_id;

                          const assignedTime = assignedFoods[timeKey];

                          const assignedFood =
                            assignedTime?.foods?.find(
                              (f) => f.item_id === food.item_id
                            );

                          const GroupIcon = food.item_group_id === 0
                            ? DEFAULT_FOOD_GROUP_ICON
                            : getFoodItemGroupIcon(food.group_code);


                          return (
                            <FoodItemAddCard
                              key={food.item_id}
                              foodDetail={food}
                              assignedFood={assignedFood}
                              GroupIcon={GroupIcon}
                              onClick={() => handleToggleFood(food)}
                              onIncrement={() =>
                                handleIncrement(timeKey, food.item_id)
                              }
                              onDecrement={() =>
                                handleDecrement(timeKey, food.item_id)
                              }
                            />
                          );
                        })}
                      </Box>
                    );
                  })}
              </>
            )}


        </Box>

      </Box>

      <ActiveTabOverlay activeTab={activeTab} onClose={handleClose} />

      <BottomFloatingPanel
        PreviousOrders={PreviousOrders}
        setActiveTab={setActiveTab}
        selected={selected}
        PatientDetail={fullDetail}
        assignedFoods={assignedFoods}
        activeTab={activeTab}
        onClose={handleClose}
        setAssignedFoods={setAssignedFoods}
        showConfirmation={showConfirmation}
        setShowConfirmation={setShowConfirmation}
        handleToggleUrgent={handleToggleUrgent}
      />

      {
        selected?.party_name === "PATIENT" &&
        <FloatingOrderTaking onOpen={() => setOpenOrderPanel(true)} />
      }

      {/* Order Taking Panel */}
      <OrderTakingPanel
        persontype={selected?.party_type_id}
        open={openOrderPanel}
        onClose={() => setOpenOrderPanel(false)}
        fullDetail={fullDetail}


      />
      {
        !openOrderPanel &&
        <BottomListTab
          setShowConfirmation={setShowConfirmation}
          assignedFoods={assignedFoods}
          onOpen={handleOpen}
          selected={selected}
          hasOrders={hasOrders}
        />
      }


      <DietCollectionAttempt
        open={showCollectionAttempt}
        onClose={() => setShowCollectionAttempt(false)}
        fullDetail={fullDetail}
      />
    </Box>
  );
};

export default PatientBedDetail;