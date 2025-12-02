import userProfileEvent from "../../src/api/v1/emitters/userProfileEvents";
import "../../src/api/v1/listeners/userProfileListener";
import { eventLogger } from "../../src/api/v1/middleware/logger";
import { UserProfile } from "../../src/api/v1/models/userProfileModel";

jest.mock("../../src/api/v1/middleware/logger", () => ({
    eventLogger: {
        info: jest.fn(),
    },
}));

describe("userProfileEvent emitter listeners", () => {
    const testUserProfile: UserProfile = {
        id: "Test Id",
        uid: "Test UID",
        username: "testUsername",
        name: "Test Name",
        email: "test@emaple.com",
    } as UserProfile;

    afterEach(() => {
        jest.clearAllMocks();
    });

    it("should call an eventLogger.info when 'newUserProfile' event is triggered", () => {
        userProfileEvent.emit("newUserProfile", testUserProfile);

        expect(eventLogger.info).toHaveBeenCalledWith(
            "New User Profile added",
            expect.objectContaining({
                id: testUserProfile.id,
                username: testUserProfile.username,
                timestamp: expect.any(String),  
            })
        );
    });

    it("should call eventLogger.info when 'updatedUserProfile' event is triggered", () => {
        userProfileEvent.emit("updatedUserProfile", testUserProfile);

        expect(eventLogger.info).toHaveBeenCalledWith(
            "User Profile updated",
            expect.objectContaining({
                id: testUserProfile.id,
                username: testUserProfile.username,
                timestamp: expect.any(String),
            })
        );
    })

});