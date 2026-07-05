from passlib.context import CryptContext

print("✅ Script started")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

password = "Admin@2026"
hashed = pwd_context.hash(password)

print("✅ Password:", password)
print("✅ Hashed password:", hashed)
