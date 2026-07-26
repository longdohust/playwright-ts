import { expect, Page, request } from "@playwright/test";
import { CommonPage } from "./commonPage";
import { CommonInterface } from "./commonInterface";
import { apiBaseUrl, host, port } from "../utils/constants-ultils";

export class Product extends CommonPage{
    constructor(page:Page) {
        super(page);
    }

    async isOnPage(){
        expect(this.page.getByText('Create a new product')).toBeVisible();
    }

    async deleteProductByAPI(token: string, productId: string){
        let req = await request.newContext();
        await req.delete(`${apiBaseUrl}/api/products/${productId}`, {
            headers: {
                'Cookie': token
            }
        });
    }
}