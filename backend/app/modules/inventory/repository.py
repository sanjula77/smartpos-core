from sqlalchemy.orm import Session
from app.modules.inventory.models import Product

class ProductRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_product_by_barcode(self, barcode: str):
        return self.db.query(Product).filter(Product.barcode == barcode).first()

    def create_product(self, product_data: dict):
        db_product = Product(**product_data)
        self.db.add(db_product)
        self.db.commit()
        self.db.refresh(db_product)
        return db_product
    
    def get_all_active_products(self):
        return self.db.query(Product).filter(Product.is_active == True).all()