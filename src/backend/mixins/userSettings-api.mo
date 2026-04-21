import UserSettingsLib "../lib/userSettings";
import Types "../types/locale";

mixin (settingsState : UserSettingsLib.State) {
  public shared query ({ caller }) func getUserSettings() : async ?Types.UserSettings {
    UserSettingsLib.getSettings(settingsState, caller);
  };

  public shared ({ caller }) func updateUserSettings(settings : Types.UserSettings) : async () {
    UserSettingsLib.putSettings(settingsState, caller, settings);
  };
};
