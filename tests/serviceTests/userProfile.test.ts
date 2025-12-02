import * as userProfileService from "../../src/api/v1/services/userProfileService";
import * as firestoreRepository from "../../src/api/v1/repositories/firestoreRepository";
import { UserProfile } from "../../src/api/v1/models/userProfileModel";



jest.mock("../../config/firebaseConfig", () => ({
  serviceAccount: {},
}));
jest.mock("../../src/api/v1/repositories/firestoreRepository");

describe("UserProfile Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should get a UserProfile by ID successfully", async () => {
        //arrange
        const mockDocumentId: string = "test-userProfile-id";
        const mockUserProfileData: UserProfile = {
            id: mockDocumentId,
            uid: "Test userProfile UID",
            username: "Test username",
            name: "Test name",
            email: "Test email",
        };

        (firestoreRepository.getDocumentById as jest.Mock).mockResolvedValue({
            id: mockDocumentId,
            data: () => mockUserProfileData
        });

        //Act
        const result: UserProfile = await userProfileService.getUserProfileById(mockDocumentId);

        // Assert
        expect(firestoreRepository.getDocumentById).toHaveBeenCalledWith(
            "userProfile",
            mockDocumentId
        );
        expect(result).toEqual(expect.objectContaining({
            id: mockDocumentId,
            uid: mockUserProfileData.uid,
            username: mockUserProfileData.username,
            name: mockUserProfileData.name,
            email: mockUserProfileData.email,
        }));
    });

    it("should get a UserProfile by username successfully", async () => {
        //arrange
        const mockUsername: string = "testUsername";
        const mockUserProfileData: UserProfile = {
            id: "Test Id",
            uid: "Test userProfile UID",
            username: mockUsername,
            name: "Test name",
            email: "Test@email.com",
        };

        (firestoreRepository.getDocumentsByFieldValues as jest.Mock).mockResolvedValue({
            empty: false,
            docs: [
                {
                    id: "Test Id",
                    data: () => mockUserProfileData,
                }
            ]
        });

        //Act
        const result: UserProfile = await userProfileService.getUserProfileByUsername(mockUsername);

        // Assert
        expect(firestoreRepository.getDocumentsByFieldValues).toHaveBeenCalledWith(
            "userProfile",
            [{ fieldName: "username", fieldValue: mockUsername }]
        );
        expect(result).toEqual(expect.objectContaining({
            id: mockUserProfileData.id,
            uid: mockUserProfileData.uid,
            username: mockUsername,
            name: mockUserProfileData.name,
            email: mockUserProfileData.email,
        }));
    });

    it("should create a UserProfile successfully", async () => {
        // Arrange
        const mockUserProfileData: {
            uid: string; //Firebase UID
            username: string;
            name: string;
            email: string;
        } = {
            uid: "Test Firebase ID", //Firebase UID
            username: "Test username",
            name: "Test name",
            email: "Test email",
        };
        const mockDocumentId: string = "test-userProfile-id";

        (firestoreRepository.createDocument as jest.Mock).mockResolvedValue(
            mockDocumentId
        );

        // Act
        const result: UserProfile = await userProfileService.createUserProfile(mockUserProfileData);

        // Assert
        expect(firestoreRepository.createDocument).toHaveBeenCalledWith(
            "userProfile",
            expect.objectContaining({
                uid: mockUserProfileData.uid,
                username: mockUserProfileData.username,
                name: mockUserProfileData.name,
                email: mockUserProfileData.email,
                createdAt: expect.any(Date),
                updatedAt: expect.any(Date),
            })
        );
        expect(result.id).toBe(mockDocumentId);
        expect(result.uid).toBe(mockUserProfileData.uid);
        expect(result.username).toBe(mockUserProfileData.username);
        expect(result.name).toBe(mockUserProfileData.name);
        expect(result.email).toBe(mockUserProfileData.email);
    });

    it("should update a UserProfile successfully", async () => {
        // Arrange
        const mockDocumentId: string = "test-userProfile-id";
        const mockUserProfile: UserProfile = {
            id: mockDocumentId,
            uid: "Test Firebase ID", //Firebase UID
            username: "Test username",
            name: "Test name",
            email: "Test email",
            createdAt: new Date(),
        };

        const mockUpdateData: Pick<UserProfile, "name" | "email"> = {
            name: "New Test name",
            email: " New Test email",
        }
        // jest.spyOn creates a mock for a specific method/function on an object, in our example the itemService
        jest.spyOn(userProfileService, "getUserProfileById").mockResolvedValue(mockUserProfile);

        // jest.Mock replaces the auto-mocked version with our specific mocked implementation
        (firestoreRepository.updateDocument as jest.Mock).mockResolvedValue(
            mockDocumentId
        );

        // Act
        const result: UserProfile = await userProfileService.updateUserProfile(mockDocumentId, mockUpdateData);

        // Assert
        expect(userProfileService.getUserProfileById).toHaveBeenCalledWith(mockDocumentId);
        expect(firestoreRepository.updateDocument).toHaveBeenCalledWith(
            "userProfile",
            mockDocumentId,
            expect.objectContaining(mockUpdateData)
        );
        expect(result).toEqual(expect.objectContaining({
        id: mockDocumentId,
        ...mockUpdateData,
        }));
        
    });

    it("should delete a UserProfile successfully", async () => {
        // Arrange
        const mockDocumentId: string = "test-userProfile-id";
        const mockUserProfile: UserProfile = {
            id: mockDocumentId,
            uid: "Test Firebase ID", //Firebase UID
            username: "Test username",
            name: "Test name",
            email: "Test email",
            createdAt: new Date(),
        };

        // jest.spyOn creates a mock for a specific method/function on an object, in our example the itemService
        jest.spyOn(userProfileService, "getUserProfileById").mockResolvedValue(mockUserProfile);

        // jest.Mock replaces the auto-mocked version with our specific mocked implementation
        (firestoreRepository.deleteDocument as jest.Mock).mockResolvedValue(
            undefined
        );

        // Act
        await userProfileService.deleteUserProfile(mockDocumentId);

        // Assert
        expect(userProfileService.getUserProfileById).toHaveBeenCalledWith(mockDocumentId);
        expect(firestoreRepository.deleteDocument).toHaveBeenCalledWith(
            "userProfile",
            mockDocumentId
        );
    });

    it('should handle Delete errors', async () => {
      // Arrange
      const mockDocumentId = "";
      const mockUserProfile: UserProfile = {
            id: mockDocumentId,
            uid: "Test Firebase ID", //Firebase UID
            username: "Test username",
            name: "Test name",
            email: "Test email",
            createdAt: new Date(),
        };
      const mockError = new Error(`UserProfile with ID ${mockDocumentId} not found`);

      jest.spyOn(userProfileService, "getUserProfileById").mockResolvedValue(mockUserProfile);
      jest.spyOn(userProfileService, "deleteUserProfile").mockRejectedValue(mockError);

      // Act & Assert
      await expect(userProfileService.deleteUserProfile(mockDocumentId))
        .rejects.toThrow(`UserProfile with ID ${mockDocumentId} not found`);
    });

    it('should handle Get by ID errors', async () => {
      // Arrange
        const mockDocumentId = "";
    
        const mockError = new Error(`UserProfile with ID ${mockDocumentId} not found`);

      
        jest.spyOn(userProfileService, "getUserProfileById").mockRejectedValue(mockError);

      // Act & Assert
        await expect(userProfileService.getUserProfileById(mockDocumentId))
            .rejects.toThrow(`UserProfile with ID ${mockDocumentId} not found`);
    });

});
