-- CreateTable
CREATE TABLE "SimilarProduct" (
    "productId" INTEGER NOT NULL,
    "similarId" INTEGER NOT NULL,

    PRIMARY KEY ("productId", "similarId"),
    CONSTRAINT "SimilarProduct_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "SimilarProduct_similarId_fkey" FOREIGN KEY ("similarId") REFERENCES "Product" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
