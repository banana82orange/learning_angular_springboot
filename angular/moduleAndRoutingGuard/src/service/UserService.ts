import { inject, Injectable } from "@angular/core";
import { SchemaDefinition } from "../api/api-validator";
import { ApiService } from "../api/api.service";
import { User } from "../model/user.model"
// user.service.ts
const UserSchema: SchemaDefinition = {
    id: { type: 'number', required: true },
    name: { type: 'string', required: true },
    bio: { type: 'string', required: false, default: 'No bio provided' }
};

@Injectable({ providedIn: 'root' })
export class UserService {
    private api = inject(ApiService);

    getUser(id: number) {
        return this.api.get<User>(`/users/${id}`, UserSchema);
    }
}