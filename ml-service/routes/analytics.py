# from fastapi import APIRouter, Depends
# from datetime import datetime, timedelta
# from db import feedback_collection, users_collection, offers_collection
# from utils.jwt_auth import get_current_admin

# router = APIRouter(prefix="/analytics", tags=["Analytics"])


# @router.get("/")
# def get_analytics(admin=Depends(get_current_admin)):

#     # =========================
#     # BASIC COUNTS
#     # =========================

#     total_users = users_collection.count_documents({})
#     total_feedback = feedback_collection.count_documents({})
#     total_offers = offers_collection.count_documents({})

#     total_admins = users_collection.count_documents({"role": "admin"})
#     total_normal_users = users_collection.count_documents({"role": "user"})

#     # =========================
#     # RATING DISTRIBUTION
#     # =========================

#     pipeline = [
#         {
#             "$group": {
#                 "_id": "$rating",
#                 "count": {"$sum": 1}
#             }
#         }
#     ]

#     ratings_data = list(feedback_collection.aggregate(pipeline))

#     rating_distribution = {
#         "1": 0,
#         "2": 0,
#         "3": 0,
#         "4": 0,
#         "5": 0,
#     }

#     for item in ratings_data:
#         rating_distribution[str(item["_id"])] = item["count"]

#     # =========================
#     # CHURN RISK
#     # =========================

#     churn_risk = {
#         "low": users_collection.count_documents({"tenure_months": {"$gte": 12}}),
#         "medium": users_collection.count_documents(
#             {"tenure_months": {"$gte": 6, "$lt": 12}}
#         ),
#         "high": users_collection.count_documents({"tenure_months": {"$lt": 6}})
#     }

#     # =========================
#     # USER ENGAGEMENT TREND
#     # =========================

#     days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
#     engagement_trend = {day: 0 for day in days}

#     seven_days_ago = datetime.utcnow() - timedelta(days=7)

#     users = users_collection.find(
#         {"last_active": {"$gte": seven_days_ago}},
#         {"last_active": 1}
#     )

#     for user in users:
#         if "last_active" in user:
#             day_index = user["last_active"].weekday()
#             engagement_trend[days[day_index]] += 1

#     # =========================
#     # OFFER REDEMPTION
#     # =========================

#     total_sent = offers_collection.count_documents({})
#     redeemed = feedback_collection.count_documents({"offer_used": True})

#     offer_redemption = {
#         "sent": total_sent,
#         "redeemed": redeemed
#     }

#     # =========================
#     # RESPONSE
#     # =========================

#     return {
#         "total_users": total_users,
#         "total_feedback": total_feedback,
#         "total_offers": total_offers,

#         "total_admins": total_admins,
#         "total_normal_users": total_normal_users,

#         "rating_distribution": rating_distribution,
#         "churn_risk": churn_risk,
#         "engagement_trend": engagement_trend,
#         "offer_redemption": offer_redemption
#     }

















from fastapi import APIRouter, Depends
from datetime import datetime, timedelta

from db import feedback_collection, users_collection, offers_collection
from utils.jwt_auth import get_current_admin

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/")
def get_analytics(admin=Depends(get_current_admin)):

    # =========================
    # BASIC COUNTS
    # =========================

    total_users = users_collection.count_documents({})
    total_feedback = feedback_collection.count_documents({})
    total_offers = offers_collection.count_documents({})

    total_admins = users_collection.count_documents({"role": "admin"})
    total_normal_users = users_collection.count_documents({"role": "user"})


    # =========================
    # RATING DISTRIBUTION
    # =========================

    pipeline = [
        {
            "$group": {
                "_id": "$rating",
                "count": {"$sum": 1}
            }
        }
    ]

    ratings_data = list(feedback_collection.aggregate(pipeline))

    rating_distribution = {
        "1": 0,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0
    }

    for item in ratings_data:
        rating_distribution[str(item["_id"])] = item["count"]


    # =========================
    # CHURN RISK
    # =========================

    churn_risk = {
        "low": users_collection.count_documents({"tenure_months": {"$gte": 12}}),
        "medium": users_collection.count_documents({
            "tenure_months": {"$gte": 6, "$lt": 12}
        }),
        "high": users_collection.count_documents({
            "tenure_months": {"$lt": 6}
        })
    }


    # =========================
    # USER ENGAGEMENT TREND
    # =========================

    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    engagement_trend = {day: 0 for day in days}

    seven_days_ago = datetime.utcnow() - timedelta(days=7)

    users = users_collection.find(
        {"last_active": {"$gte": seven_days_ago}},
        {"last_active": 1}
    )

    for user in users:

        if "last_active" in user:

            day_index = user["last_active"].weekday()
            engagement_trend[days[day_index]] += 1


    # =========================
    # OFFER REDEMPTION
    # =========================

    total_sent = offers_collection.count_documents({})

    redeemed = 0

    users = users_collection.find({}, {"redeemed_offers": 1})

    for user in users:

        if "redeemed_offers" in user:
            redeemed += len(user["redeemed_offers"])


    offer_redemption = {
        "sent": total_sent,
        "redeemed": redeemed
    }


    # =========================
    # RESPONSE
    # =========================

    return {

        "total_users": total_users,
        "total_feedback": total_feedback,
        "total_offers": total_offers,

        "total_admins": total_admins,
        "total_normal_users": total_normal_users,

        "rating_distribution": rating_distribution,
        "churn_risk": churn_risk,
        "engagement_trend": engagement_trend,
        "offer_redemption": offer_redemption
    }