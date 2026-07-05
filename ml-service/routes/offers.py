# # # # # # # from fastapi import APIRouter, Depends, HTTPException
# # # # # # # from pydantic import BaseModel
# # # # # # # from datetime import datetime
# # # # # # # from db import offers_collection
# # # # # # # from utils.jwt_auth import get_current_admin

# # # # # # # router = APIRouter(prefix="/offers", tags=["Offers"])


# # # # # # # # =========================
# # # # # # # # Schema
# # # # # # # # =========================
# # # # # # # class OfferCreate(BaseModel):
# # # # # # #     title: str
# # # # # # #     description: str
# # # # # # #     discount: str


# # # # # # # # =========================
# # # # # # # # 🔐 ADMIN - Create Offer
# # # # # # # # =========================
# # # # # # # @router.post("/")
# # # # # # # def create_offer(data: OfferCreate, admin=Depends(get_current_admin)):

# # # # # # #     offer = {
# # # # # # #         "title": data.title,
# # # # # # #         "description": data.description,
# # # # # # #         "discount": data.discount,
# # # # # # #         "created_at": datetime.utcnow(),
# # # # # # #         "active": True
# # # # # # #     }

# # # # # # #     offers_collection.insert_one(offer)

# # # # # # #     return {"message": "Offer created successfully"}


# # # # # # # # =========================
# # # # # # # # 👤 USER - Get Active Offers
# # # # # # # # =========================
# # # # # # # @router.get("/")
# # # # # # # def get_offers():

# # # # # # #     offers = list(
# # # # # # #         offers_collection.find(
# # # # # # #             {"active": True},
# # # # # # #             {"_id": 0}
# # # # # # #         )
# # # # # # #     )

# # # # # # #     return offers




# # # # # # main code for offers

# # # # from fastapi import APIRouter, Depends
# # # # from pydantic import BaseModel
# # # # from datetime import datetime
# # # # from db import offers_collection
# # # # from utils.jwt_auth import get_current_admin

# # # # router = APIRouter(prefix="/offers", tags=["Offers"])


# # # # # =========================
# # # # # Schema
# # # # # =========================
# # # # class OfferCreate(BaseModel):
# # # #     title: str
# # # #     description: str
# # # #     discount: str


# # # # # =========================
# # # # # 🔐 ADMIN - Create Offer
# # # # # =========================
# # # # @router.post("/")
# # # # def create_offer(data: OfferCreate, admin=Depends(get_current_admin)):

# # # #     offer = {
# # # #         "title": data.title,
# # # #         "description": data.description,
# # # #         "discount": data.discount,
# # # #         "created_at": datetime.utcnow(),
# # # #         "active": True
# # # #     }

# # # #     result = offers_collection.insert_one(offer)

# # # #     return {
# # # #         "message": "Offer created successfully",
# # # #         "offer_id": str(result.inserted_id)
# # # #     }


# # # # # =========================
# # # # # 👤 USER - Get Active Offers
# # # # # =========================
# # # # @router.get("/")
# # # # def get_offers():

# # # #     offers = list(
# # # #         offers_collection.find(
# # # #             {"active": True},
# # # #             {"_id": 0}
# # # #         )
# # # #     )

# # # #     return {
# # # #         "offers": offers
# # # #     }


# # # # # =========================
# # # # # 🔐 ADMIN - Deactivate Offer
# # # # # =========================
# # # # @router.delete("/{title}")
# # # # def delete_offer(title: str, admin=Depends(get_current_admin)):

# # # #     offers_collection.update_one(
# # # #         {"title": title},
# # # #         {"$set": {"active": False}}
# # # #     )

# # # #     return {"message": "Offer removed"}







# # # # # from fastapi import APIRouter, Depends, HTTPException
# # # # # from pydantic import BaseModel
# # # # # from datetime import datetime
# # # # # from bson import ObjectId

# # # # # from db import offers_collection, users_collection
# # # # # from utils.jwt_auth import get_current_admin, get_current_user

# # # # # router = APIRouter(prefix="/offers", tags=["Offers"])


# # # # # # =========================
# # # # # # Schema
# # # # # # =========================

# # # # # class OfferCreate(BaseModel):
# # # # #     title: str
# # # # #     description: str
# # # # #     discount: str


# # # # # # =========================
# # # # # # 🔐 ADMIN - Create Offer
# # # # # # =========================

# # # # # @router.post("/")
# # # # # def create_offer(data: OfferCreate, admin=Depends(get_current_admin)):

# # # # #     offer = {
# # # # #         "title": data.title,
# # # # #         "description": data.description,
# # # # #         "discount": data.discount,
# # # # #         "created_at": datetime.utcnow(),
# # # # #         "active": True
# # # # #     }

# # # # #     result = offers_collection.insert_one(offer)

# # # # #     return {
# # # # #         "message": "Offer created successfully",
# # # # #         "offer_id": str(result.inserted_id)
# # # # #     }


# # # # # # =========================
# # # # # # 👤 USER - Get Active Offers
# # # # # # =========================

# # # # # @router.get("/")
# # # # # def get_offers():

# # # # #     offers = []

# # # # #     for offer in offers_collection.find({"active": True}):
# # # # #         offer["_id"] = str(offer["_id"])
# # # # #         offers.append(offer)

# # # # #     return {
# # # # #         "offers": offers
# # # # #     }


# # # # # # =========================
# # # # # # 👤 USER - Redeem Offer
# # # # # # =========================

# # # # # @router.post("/redeem/{offer_id}")
# # # # # def redeem_offer(offer_id: str, user=Depends(get_current_user)):

# # # # #     offer = offers_collection.find_one({"_id": ObjectId(offer_id)})

# # # # #     if not offer:
# # # # #         raise HTTPException(status_code=404, detail="Offer not found")

# # # # #     users_collection.update_one(
# # # # #         {"email": user["email"]},
# # # # #         {
# # # # #             "$push": {
# # # # #                 "redeemed_offers": {
# # # # #                     "offer_id": offer_id,
# # # # #                     "title": offer["title"],
# # # # #                     "discount": offer["discount"],
# # # # #                     "redeemed_at": datetime.utcnow()
# # # # #                 }
# # # # #             }
# # # # #         }
# # # # #     )

# # # # #     return {
# # # # #         "message": "Offer redeemed successfully"
# # # # #     }


# # # # # # =========================
# # # # # # 🔐 ADMIN - Deactivate Offer
# # # # # # =========================

# # # # # @router.delete("/{offer_id}")
# # # # # def delete_offer(offer_id: str, admin=Depends(get_current_admin)):

# # # # #     offers_collection.update_one(
# # # # #         {"_id": ObjectId(offer_id)},
# # # # #         {"$set": {"active": False}}
# # # # #     )

# # # # #     return {"message": "Offer removed"}























# # # from fastapi import APIRouter, Depends, HTTPException
# # # from pydantic import BaseModel
# # # from datetime import datetime
# # # from bson import ObjectId

# # # from db import offers_collection, users_collection
# # # from utils.jwt_auth import get_current_admin, get_current_user

# # # router = APIRouter(prefix="/offers", tags=["Offers"])


# # # # =========================
# # # # Schema
# # # # =========================
# # # class OfferCreate(BaseModel):
# # #     title: str
# # #     description: str
# # #     discount: str


# # # # =========================
# # # # 🔐 ADMIN - Create Offer
# # # # =========================
# # # @router.post("/")
# # # def create_offer(data: OfferCreate, admin=Depends(get_current_admin)):

# # #     offer = {
# # #         "title": data.title,
# # #         "description": data.description,
# # #         "discount": data.discount,
# # #         "created_at": datetime.utcnow(),
# # #         "active": True
# # #     }

# # #     result = offers_collection.insert_one(offer)

# # #     return {
# # #         "message": "Offer created successfully",
# # #         "offer_id": str(result.inserted_id)
# # #     }


# # # # =========================
# # # # 👤 USER - Get Active Offers
# # # # =========================
# # # @router.get("/")
# # # def get_offers():

# # #     offers = []

# # #     for offer in offers_collection.find({"active": True}):

# # #         offer["_id"] = str(offer["_id"])   # convert ObjectId → string
# # #         offers.append(offer)

# # #     return {"offers": offers}


# # # # =========================
# # # # 👤 USER - Redeem Offer
# # # # =========================
# # # @router.post("/redeem/{offer_id}")
# # # def redeem_offer(offer_id: str, user=Depends(get_current_user)):

# # #     offer = offers_collection.find_one({"_id": ObjectId(offer_id)})

# # #     if not offer:
# # #         raise HTTPException(status_code=404, detail="Offer not found")

# # #     user_data = users_collection.find_one({"email": user["email"]})

# # #     # prevent duplicate redemption
# # #     if user_data and "redeemed_offers" in user_data:
# # #         for r in user_data["redeemed_offers"]:
# # #             if r["offer_id"] == offer_id:
# # #                 raise HTTPException(
# # #                     status_code=400,
# # #                     detail="Offer already redeemed"
# # #                 )

# # #     users_collection.update_one(
# # #         {"email": user["email"]},
# # #         {
# # #             "$push": {
# # #                 "redeemed_offers": {
# # #                     "offer_id": offer_id,
# # #                     "title": offer["title"],
# # #                     "discount": offer["discount"],
# # #                     "redeemed_at": datetime.utcnow()
# # #                 }
# # #             }
# # #         }
# # #     )

# # #     return {"message": "Offer redeemed successfully"}


# # # # =========================
# # # # 🔐 ADMIN - Deactivate Offer
# # # # =========================
# # # @router.delete("/{offer_id}")
# # # def delete_offer(offer_id: str, admin=Depends(get_current_admin)):

# # #     result = offers_collection.update_one(
# # #         {"_id": ObjectId(offer_id)},
# # #         {"$set": {"active": False}}
# # #     )

# # #     if result.modified_count == 0:
# # #         raise HTTPException(status_code=404, detail="Offer not found")

# # #     return {"message": "Offer removed successfully"}



















# # from fastapi import APIRouter, Depends, HTTPException
# # from pydantic import BaseModel
# # from datetime import datetime
# # from bson import ObjectId
# # from bson.errors import InvalidId

# # from utils.email_service import send_offer_email
# # from db import users_collection

# # from db import offers_collection, users_collection
# # from utils.jwt_auth import get_current_admin, get_current_user

# # router = APIRouter(prefix="/offers", tags=["Offers"])


# # # =========================
# # # Schema
# # # =========================
# # class OfferCreate(BaseModel):
# #     title: str
# #     description: str
# #     discount: str


# # # =========================
# # # 🔐 ADMIN - Create Offer
# # # =========================
# # # @router.post("/")
# # # def create_offer(data: OfferCreate, admin=Depends(get_current_admin)):

# #     offer = {
# #         "title": data.title,
# #         "description": data.description,
# #         "discount": data.discount,
# #         "created_at": datetime.utcnow(),
# #         "active": True
# #     }

# #     result = offers_collection.insert_one(offer)

# #     return {
# #         "message": "Offer created successfully",
# #         "offer_id": str(result.inserted_id)
# #     }


# # @router.post("/")
# # def create_offer(data: OfferCreate, admin=Depends(get_current_admin)):

# #     offer = {
# #         "title": data.title,
# #         "description": data.description,
# #         "discount": data.discount,
# #         "created_at": datetime.utcnow(),
# #         "active": True
# #     }

# #     result = offers_collection.insert_one(offer)

# #     # GET USERS EMAILS
# #     users = users_collection.find({}, {"email": 1})

# #     for user in users:
# #         try:
# #             send_offer_email(
# #                 user["email"],
# #                 data.title,
# #                 data.description
# #             )
# #         except:
# #             pass

# #     return {
# #         "message": "Offer created and emails sent",
# #         "offer_id": str(result.inserted_id)
# #     }

# # # =========================
# # # 👤 USER - Get Active Offers
# # # =========================
# # @router.get("/")
# # def get_offers():

# #     offers = []

# #     for offer in offers_collection.find({"active": True}):

# #         offer["_id"] = str(offer["_id"])  # Convert ObjectId → string
# #         offers.append(offer)

# #     return {"offers": offers}


# # # =========================
# # # 👤 USER - Redeem Offer
# # # =========================
# # @router.post("/redeem/{offer_id}")
# # def redeem_offer(offer_id: str, user=Depends(get_current_user)):

# #     try:
# #         offer_object_id = ObjectId(offer_id)
# #     except InvalidId:
# #         raise HTTPException(status_code=400, detail="Invalid offer ID")

# #     offer = offers_collection.find_one({"_id": offer_object_id})

# #     if not offer:
# #         raise HTTPException(status_code=404, detail="Offer not found")

# #     user_data = users_collection.find_one({"email": user["email"]})

# #     # Check duplicate redemption
# #     if user_data and "redeemed_offers" in user_data:
# #         for redeemed in user_data["redeemed_offers"]:
# #             if redeemed["offer_id"] == offer_id:
# #                 raise HTTPException(
# #                     status_code=400,
# #                     detail="Offer already redeemed"
# #                 )

# #     users_collection.update_one(
# #         {"email": user["email"]},
# #         {
# #             "$push": {
# #                 "redeemed_offers": {
# #                     "offer_id": offer_id,
# #                     "title": offer["title"],
# #                     "discount": offer["discount"],
# #                     "redeemed_at": datetime.utcnow()
# #                 }
# #             }
# #         },
# #         upsert=True
# #     )

# #     return {
# #         "message": "Offer redeemed successfully"
# #     }


# # # =========================
# # # 🔐 ADMIN - Deactivate Offer
# # # =========================
# # @router.delete("/{offer_id}")
# # def delete_offer(offer_id: str, admin=Depends(get_current_admin)):

# #     try:
# #         offer_object_id = ObjectId(offer_id)
# #     except InvalidId:
# #         raise HTTPException(status_code=400, detail="Invalid offer ID")

# #     result = offers_collection.update_one(
# #         {"_id": offer_object_id},
# #         {"$set": {"active": False}}
# #     )

# #     if result.modified_count == 0:
# #         raise HTTPException(status_code=404, detail="Offer not found")

# #     return {"message": "Offer removed successfully"}














# from fastapi import APIRouter, Depends, HTTPException
# from pydantic import BaseModel
# from datetime import datetime
# from bson import ObjectId
# from bson.errors import InvalidId

# from db import offers_collection, users_collection
# from utils.jwt_auth import get_current_admin, get_current_user
# from utils.email_service import send_offer_email
# from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks

# router = APIRouter(prefix="/offers", tags=["Offers"])


# # =========================
# # Schema
# # =========================
# class OfferCreate(BaseModel):
#     title: str
#     description: str
#     discount: str


# # =========================
# # 🔐 ADMIN - Create Offer
# # =========================
# # @router.post("/")
# # def create_offer(data: OfferCreate, admin=Depends(get_current_admin)):

# #     offer = {
# #         "title": data.title,
# #         "description": data.description,
# #         "discount": data.discount,
# #         "created_at": datetime.utcnow(),
# #         "active": True
# #     }

# #     result = offers_collection.insert_one(offer)

# #     # Send email to all users
# #     users = users_collection.find({}, {"email": 1})

# #     for user in users:
# #         try:
# #             send_offer_email(
# #                 user["email"],
# #                 data.title,
# #                 data.description
# #             )
# #         except Exception as e:
# #             print("Email error:", e)

# #     return {
# #         "message": "Offer created and emails sent",
# #         "offer_id": str(result.inserted_id)
# #     }


# @router.post("/")
# def create_offer(
#     data: OfferCreate,
#     background_tasks: BackgroundTasks,
#     admin=Depends(get_current_admin)
# ):

#     offer = {
#         "title": data.title,
#         "description": data.description,
#         "discount": data.discount,
#         "created_at": datetime.utcnow(),
#         "active": True
#     }

#     result = offers_collection.insert_one(offer)

#     # Fetch user emails
#     users = users_collection.find({"role": "user"}, {"email": 1})

#     for user in users:
#         email = user.get("email")

#         if email:
#             background_tasks.add_task(
#                 send_offer_email,
#                 email,
#                 data.title,
#                 data.description
#             )

#     return {
#         "message": "Offer created. Emails sending in background",
#         "offer_id": str(result.inserted_id)
#     }


# # =========================
# # 👤 USER - Get Active Offers
# # =========================
# @router.get("/")
# def get_offers():

#     offers = []

#     for offer in offers_collection.find({"active": True}):

#         offer["_id"] = str(offer["_id"])  # Convert ObjectId → string
#         offers.append(offer)

#     return {"offers": offers}


# # =========================
# # 👤 USER - Redeem Offer
# # =========================
# @router.post("/redeem/{offer_id}")
# def redeem_offer(offer_id: str, user=Depends(get_current_user)):

#     try:
#         offer_object_id = ObjectId(offer_id)
#     except InvalidId:
#         raise HTTPException(status_code=400, detail="Invalid offer ID")

#     offer = offers_collection.find_one({"_id": offer_object_id})

#     if not offer:
#         raise HTTPException(status_code=404, detail="Offer not found")

#     user_data = users_collection.find_one({"email": user["email"]})

#     # Prevent duplicate redemption
#     if user_data and "redeemed_offers" in user_data:
#         for redeemed in user_data["redeemed_offers"]:
#             if redeemed["offer_id"] == offer_id:
#                 raise HTTPException(
#                     status_code=400,
#                     detail="Offer already redeemed"
#                 )

#     users_collection.update_one(
#         {"email": user["email"]},
#         {
#             "$push": {
#                 "redeemed_offers": {
#                     "offer_id": offer_id,
#                     "title": offer["title"],
#                     "discount": offer["discount"],
#                     "redeemed_at": datetime.utcnow()
#                 }
#             }
#         },
#         upsert=True
#     )

#     return {
#         "message": "Offer redeemed successfully"
#     }


# # =========================
# # 🔐 ADMIN - Deactivate Offer
# # =========================
# @router.delete("/{offer_id}")
# def delete_offer(offer_id: str, admin=Depends(get_current_admin)):

#     try:
#         offer_object_id = ObjectId(offer_id)
#     except InvalidId:
#         raise HTTPException(status_code=400, detail="Invalid offer ID")

#     result = offers_collection.update_one(
#         {"_id": offer_object_id},
#         {"$set": {"active": False}}
#     )

#     if result.modified_count == 0:
#         raise HTTPException(status_code=404, detail="Offer not found")

#     return {"message": "Offer removed successfully"}






from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from pydantic import BaseModel
from datetime import datetime
from bson import ObjectId
from bson.errors import InvalidId

from db import offers_collection, users_collection
from utils.jwt_auth import get_current_admin, get_current_user
from utils.email_service import send_offer_email

router = APIRouter(prefix="/offers", tags=["Offers"])


# =========================
# Schema
# =========================
class OfferCreate(BaseModel):
    title: str
    description: str
    discount: str


# =========================
# 🔐 ADMIN - Create Offer
# =========================
@router.post("/")
def create_offer(
    data: OfferCreate,
    background_tasks: BackgroundTasks,
    admin=Depends(get_current_admin)
):

    offer = {
        "title": data.title,
        "description": data.description,
        "discount": data.discount,
        "created_at": datetime.utcnow(),
        "active": True
    }

    result = offers_collection.insert_one(offer)

    # Send email ONLY to users (not admin)
    users = users_collection.find({"role": "user"}, {"email": 1})

    for user in users:
        email = user.get("email")

        if email:
            background_tasks.add_task(
                send_offer_email,
                email,
                data.title,
                data.description
            )

    return {
        "message": "Offer created and emails are sending",
        "offer_id": str(result.inserted_id)
    }


# =========================
# 👤 USER - Get Active Offers
# =========================
@router.get("/")
def get_offers():

    offers = []

    for offer in offers_collection.find({"active": True}):
        offer["_id"] = str(offer["_id"])
        offers.append(offer)

    return {"offers": offers}


# =========================
# 👤 USER - Redeem Offer
# =========================
@router.post("/redeem/{offer_id}")
def redeem_offer(offer_id: str, user=Depends(get_current_user)):

    try:
        offer_object_id = ObjectId(offer_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid offer ID")

    offer = offers_collection.find_one({"_id": offer_object_id})

    if not offer:
        raise HTTPException(status_code=404, detail="Offer not found")

    user_data = users_collection.find_one({"email": user["email"]})

    if user_data and "redeemed_offers" in user_data:
        for redeemed in user_data["redeemed_offers"]:
            if redeemed["offer_id"] == offer_id:
                raise HTTPException(
                    status_code=400,
                    detail="Offer already redeemed"
                )

    users_collection.update_one(
        {"email": user["email"]},
        {
            "$push": {
                "redeemed_offers": {
                    "offer_id": offer_id,
                    "title": offer["title"],
                    "discount": offer["discount"],
                    "redeemed_at": datetime.utcnow()
                }
            }
        },
        upsert=True
    )

    return {"message": "Offer redeemed successfully"}


# =========================
# 🔐 ADMIN - Deactivate Offer
# =========================
@router.delete("/{offer_id}")
def delete_offer(offer_id: str, admin=Depends(get_current_admin)):

    try:
        offer_object_id = ObjectId(offer_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid offer ID")

    result = offers_collection.update_one(
        {"_id": offer_object_id},
        {"$set": {"active": False}}
    )

    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Offer not found")

    return {"message": "Offer removed successfully"}